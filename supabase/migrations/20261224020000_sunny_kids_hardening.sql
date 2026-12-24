-- Sunny Kids 服务端加固：同步码有效期（30 天）、按 IP + 同步码失败限流、RLS / 函数权限收紧
-- 基线见 20261224000000_baseline_snapshot.sql（从线上 schema 导出）。
-- 不修改 RPC 名称与参数；失败/受限时返回 { ok: false, error: '...' }，客户端 family-sync.js / admin.html 已同步适配。
-- 同步码仍然只保存 SHA-256 哈希（sync_code_hash），不保存明文。
--
-- 限流策略（每窗口 1 小时）：
--   pull 失败：IP + 同步码哈希 ≤ 5 次/小时；同一 IP 跨码总失败 ≤ 20 次/小时
--   push 失败：IP + 同步码哈希 ≤ 5 次/小时；同一 IP 跨码总失败 ≤ 20 次/小时
--   get_stats 密码失败：IP ≤ 5 次/小时
--   RPC 吞吐上限（成功 + 失败都计）：create 20/小时/IP；pull 120/小时/IP；
--     push 600/小时/IP 且 240/小时/IP+码；get_stats 60/小时/IP
-- 成功拉取/上传后会清掉该 IP+码的失败计数，避免误输一次影响正常同步。

-- ============================================================
-- 1) 家庭同步：30 天有效期 + 过期清理索引
-- ============================================================
alter table public.sunny_kids_families
  add column if not exists expires_at timestamptz not null default (now() + interval '30 days');

create index if not exists idx_sk_families_expires_at on public.sunny_kids_families (expires_at);

-- ============================================================
-- 2) 限流表（不暴露给 anon / authenticated，只由 security definer 函数访问）
-- ============================================================
create table if not exists public.sunny_kids_rate_limits (
  bucket text primary key,
  window_start timestamptz not null default now(),
  hits integer not null default 0
);

alter table public.sunny_kids_rate_limits enable row level security;
revoke all on table public.sunny_kids_rate_limits from public, anon, authenticated;

-- ============================================================
-- 3) 内部工具函数（revoke 后仅 security definer 内部可调用）
-- ============================================================
create or replace function public.sunny_kids_client_ip()
returns text
language plpgsql
stable
security definer
set search_path = public, extensions
as $$
declare
  v_headers jsonb;
  v_ip text;
begin
  begin
    v_headers := nullif(current_setting('request.headers', true), '')::jsonb;
  exception when others then
    v_headers := null;
  end;
  v_ip := split_part(coalesce(v_headers ->> 'x-forwarded-for', ''), ',', 1);
  v_ip := btrim(coalesce(v_ip, ''));
  if v_ip = '' then
    v_ip := btrim(coalesce(v_headers ->> 'x-real-ip', ''));
  end if;
  if v_ip = '' then
    v_ip := 'unknown';
  end if;
  return left(v_ip, 64);
end;
$$;

-- 计数型限流：每次调用都 +1，超过上限返回 allowed=false（成功/失败都计）
create or replace function public.sunny_kids_rate_limit(p_bucket text, p_limit integer, p_window_seconds integer)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_limit integer := greatest(1, coalesce(p_limit, 1));
  v_window interval := make_interval(secs => greatest(1, least(coalesce(p_window_seconds, 3600), 604800)));
  v_row record;
  v_retry integer;
begin
  insert into public.sunny_kids_rate_limits as rl (bucket, window_start, hits)
  values (left(p_bucket, 200), now(), 1)
  on conflict (bucket) do update
    set window_start = case
          when rl.window_start + v_window <= now() then now()
          else rl.window_start
        end,
        hits = case
          when rl.window_start + v_window <= now() then 1
          else rl.hits + 1
        end
  returning window_start, hits into v_row;

  if v_row.hits > v_limit then
    v_retry := greatest(1, ceil(extract(epoch from (v_row.window_start + v_window - now())))::integer);
    return jsonb_build_object('allowed', false, 'retry_after', v_retry);
  end if;
  return jsonb_build_object('allowed', true, 'retry_after', 0);
end;
$$;

-- 失败型限流：先检查是否已达上限（不计数），失败后再调用 rate_hit 计数
create or replace function public.sunny_kids_rate_blocked(p_bucket text, p_limit integer, p_window_seconds integer)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_bucket text := left(p_bucket, 200);
  v_limit integer := greatest(1, coalesce(p_limit, 1));
  v_window interval := make_interval(secs => greatest(1, least(coalesce(p_window_seconds, 3600), 604800)));
  v_row record;
  v_retry integer;
begin
  select window_start, hits into v_row
    from public.sunny_kids_rate_limits
   where bucket = v_bucket;
  if not found then
    return jsonb_build_object('allowed', true, 'retry_after', 0);
  end if;
  if v_row.window_start + v_window <= now() or v_row.hits < v_limit then
    return jsonb_build_object('allowed', true, 'retry_after', 0);
  end if;
  v_retry := greatest(1, ceil(extract(epoch from (v_row.window_start + v_window - now())))::integer);
  return jsonb_build_object('allowed', false, 'retry_after', v_retry);
end;
$$;

create or replace function public.sunny_kids_rate_hit(p_bucket text, p_window_seconds integer)
returns void
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_window interval := make_interval(secs => greatest(1, least(coalesce(p_window_seconds, 3600), 604800)));
begin
  insert into public.sunny_kids_rate_limits as rl (bucket, window_start, hits)
  values (left(p_bucket, 200), now(), 1)
  on conflict (bucket) do update
    set window_start = case
          when rl.window_start + v_window <= now() then now()
          else rl.window_start
        end,
        hits = case
          when rl.window_start + v_window <= now() then 1
          else rl.hits + 1
        end;
end;
$$;

create or replace function public.sunny_kids_rate_reset(p_bucket text)
returns void
language sql
security definer
set search_path = public, extensions
as $$
  delete from public.sunny_kids_rate_limits where bucket = left(p_bucket, 200);
$$;

-- 清理：删除过期超过 7 天的同步记录 + 2 天前的限流窗口。
-- pg_cron 定时调用（若可用）；create_family 也会顺手清理。
create or replace function public.sunny_kids_cleanup(p_families integer default 50)
returns integer
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_deleted integer := 0;
begin
  with doomed as (
    select id from public.sunny_kids_families
     where expires_at < now() - interval '7 days'
     order by expires_at
     limit greatest(1, least(coalesce(p_families, 50), 500))
  )
  delete from public.sunny_kids_families f using doomed d where f.id = d.id;
  get diagnostics v_deleted = row_count;

  delete from public.sunny_kids_rate_limits where window_start < now() - interval '2 days';
  return v_deleted;
end;
$$;

-- ============================================================
-- 4) RPC：签名不变；失败/受限返回 { ok:false, error:'...' }（限流计数需要持久化，不能靠抛异常回滚）
-- ============================================================

-- 创建 / 刷新家庭同步：同步码格式错误仍抛 invalid_sync_code（与旧客户端兼容）
create or replace function public.sunny_kids_create_family(p_sync_code text, p_profiles jsonb, p_progress jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_clean text := regexp_replace(upper(trim(coalesce(p_sync_code, ''))), '[^A-Z0-9]', '', 'g');
  v_hash text;
  v_ip text;
  v_rl jsonb;
  v_size integer;
  v_updated timestamptz;
  v_expires timestamptz;
begin
  if char_length(v_clean) < 6 or char_length(v_clean) > 16 then
    raise exception 'invalid_sync_code' using errcode = '22023';
  end if;
  v_hash := public.sunny_kids_hash_sync_code(v_clean);
  v_ip := public.sunny_kids_client_ip();

  v_rl := public.sunny_kids_rate_limit('create:' || v_ip, 20, 3600);
  if not coalesce((v_rl ->> 'allowed')::boolean, false) then
    return jsonb_build_object('ok', false, 'error', 'rate_limited', 'retry_after', v_rl -> 'retry_after');
  end if;

  v_size := coalesce(pg_column_size(coalesce(p_profiles, '[]'::jsonb)), 0)
          + coalesce(pg_column_size(coalesce(p_progress, '{}'::jsonb)), 0);
  if v_size > 262144 then
    return jsonb_build_object('ok', false, 'error', 'payload_too_large');
  end if;

  -- 顺手清理过期记录（失败不影响创建）。
  begin
    perform public.sunny_kids_cleanup(20);
  exception when others then
    null;
  end;

  insert into public.sunny_kids_families (sync_code_hash, profiles_json, progress_json, updated_at, expires_at)
  values (v_hash, coalesce(p_profiles, '[]'::jsonb), coalesce(p_progress, '{}'::jsonb), now(), now() + interval '30 days')
  on conflict (sync_code_hash) do update
    set profiles_json = excluded.profiles_json,
        progress_json = excluded.progress_json,
        updated_at = now(),
        expires_at = now() + interval '30 days'
  returning updated_at, expires_at into v_updated, v_expires;

  return jsonb_build_object('ok', true, 'updated_at', v_updated, 'expires_at', v_expires);
end;
$$;

-- 拉取：IP 吞吐上限 + 失败型限流（IP+码 ≤5 次/小时，IP 总失败 ≤20 次/小时）；过期码返回 sync_code_expired
create or replace function public.sunny_kids_pull_family(p_sync_code text)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_clean text := regexp_replace(upper(trim(coalesce(p_sync_code, ''))), '[^A-Z0-9]', '', 'g');
  v_hash text;
  v_ip text;
  v_rl jsonb;
  v_code_bucket text;
  v_row record;
begin
  if char_length(v_clean) < 6 or char_length(v_clean) > 16 then
    raise exception 'invalid_sync_code' using errcode = '22023';
  end if;
  v_hash := public.sunny_kids_hash_sync_code(v_clean);
  v_ip := public.sunny_kids_client_ip();
  v_code_bucket := 'pull-fail-code:' || v_ip || ':' || left(v_hash, 24);

  v_rl := public.sunny_kids_rate_limit('pull-ip:' || v_ip, 120, 3600);
  if not coalesce((v_rl ->> 'allowed')::boolean, false) then
    return jsonb_build_object('ok', false, 'error', 'rate_limited', 'retry_after', v_rl -> 'retry_after');
  end if;

  v_rl := public.sunny_kids_rate_blocked(v_code_bucket, 5, 3600);
  if not coalesce((v_rl ->> 'allowed')::boolean, false) then
    return jsonb_build_object('ok', false, 'error', 'rate_limited', 'retry_after', v_rl -> 'retry_after');
  end if;

  v_rl := public.sunny_kids_rate_blocked('pull-fail-ip:' || v_ip, 20, 3600);
  if not coalesce((v_rl ->> 'allowed')::boolean, false) then
    return jsonb_build_object('ok', false, 'error', 'rate_limited', 'retry_after', v_rl -> 'retry_after');
  end if;

  select profiles_json, progress_json, updated_at, expires_at
    into v_row
    from public.sunny_kids_families
   where sync_code_hash = v_hash;

  if not found then
    perform public.sunny_kids_rate_hit(v_code_bucket, 3600);
    perform public.sunny_kids_rate_hit('pull-fail-ip:' || v_ip, 3600);
    return jsonb_build_object('ok', false, 'error', 'family_not_found');
  end if;
  if v_row.expires_at < now() then
    perform public.sunny_kids_rate_hit(v_code_bucket, 3600);
    perform public.sunny_kids_rate_hit('pull-fail-ip:' || v_ip, 3600);
    return jsonb_build_object('ok', false, 'error', 'sync_code_expired');
  end if;

  perform public.sunny_kids_rate_reset(v_code_bucket);

  return jsonb_build_object(
    'ok', true,
    'profiles', v_row.profiles_json,
    'progress', v_row.progress_json,
    'updated_at', v_row.updated_at,
    'expires_at', v_row.expires_at
  );
end;
$$;

-- 上传：同样限流 + 过期校验；只有未过期的同步码可写入
create or replace function public.sunny_kids_push_family(p_sync_code text, p_profiles jsonb, p_progress jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_clean text := regexp_replace(upper(trim(coalesce(p_sync_code, ''))), '[^A-Z0-9]', '', 'g');
  v_hash text;
  v_ip text;
  v_rl jsonb;
  v_code_bucket text;
  v_size integer;
  v_updated timestamptz;
  v_expires timestamptz;
begin
  if char_length(v_clean) < 6 or char_length(v_clean) > 16 then
    raise exception 'invalid_sync_code' using errcode = '22023';
  end if;
  v_hash := public.sunny_kids_hash_sync_code(v_clean);
  v_ip := public.sunny_kids_client_ip();
  v_code_bucket := 'push-fail-code:' || v_ip || ':' || left(v_hash, 24);

  v_rl := public.sunny_kids_rate_limit('push-ip:' || v_ip, 600, 3600);
  if not coalesce((v_rl ->> 'allowed')::boolean, false) then
    return jsonb_build_object('ok', false, 'error', 'rate_limited', 'retry_after', v_rl -> 'retry_after');
  end if;
  v_rl := public.sunny_kids_rate_limit('push-code:' || v_ip || ':' || left(v_hash, 24), 240, 3600);
  if not coalesce((v_rl ->> 'allowed')::boolean, false) then
    return jsonb_build_object('ok', false, 'error', 'rate_limited', 'retry_after', v_rl -> 'retry_after');
  end if;

  v_rl := public.sunny_kids_rate_blocked(v_code_bucket, 5, 3600);
  if not coalesce((v_rl ->> 'allowed')::boolean, false) then
    return jsonb_build_object('ok', false, 'error', 'rate_limited', 'retry_after', v_rl -> 'retry_after');
  end if;
  v_rl := public.sunny_kids_rate_blocked('push-fail-ip:' || v_ip, 20, 3600);
  if not coalesce((v_rl ->> 'allowed')::boolean, false) then
    return jsonb_build_object('ok', false, 'error', 'rate_limited', 'retry_after', v_rl -> 'retry_after');
  end if;

  v_size := coalesce(pg_column_size(coalesce(p_profiles, '[]'::jsonb)), 0)
          + coalesce(pg_column_size(coalesce(p_progress, '{}'::jsonb)), 0);
  if v_size > 262144 then
    return jsonb_build_object('ok', false, 'error', 'payload_too_large');
  end if;

  update public.sunny_kids_families
     set profiles_json = coalesce(p_profiles, '[]'::jsonb),
         progress_json = coalesce(p_progress, '{}'::jsonb),
         updated_at = now()
   where sync_code_hash = v_hash
     and expires_at >= now()
   returning updated_at, expires_at into v_updated, v_expires;

  if not found then
    perform public.sunny_kids_rate_hit(v_code_bucket, 3600);
    perform public.sunny_kids_rate_hit('push-fail-ip:' || v_ip, 3600);
    select expires_at into v_expires from public.sunny_kids_families where sync_code_hash = v_hash;
    if not found then
      return jsonb_build_object('ok', false, 'error', 'family_not_found');
    end if;
    return jsonb_build_object('ok', false, 'error', 'sync_code_expired');
  end if;

  perform public.sunny_kids_rate_reset(v_code_bucket);

  return jsonb_build_object('ok', true, 'updated_at', v_updated, 'expires_at', v_expires);
end;
$$;

-- 后台统计：IP 限流（总尝试 ≤60/小时，密码失败 ≤5/小时）；密码错误返回 ok:false（计数需持久化）
create or replace function public.sunny_kids_get_stats(p_password text, p_days integer default 30)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_hash text;
  v_ip text;
  v_rl jsonb;
  v_days integer := greatest(1, least(coalesce(p_days, 30), 365));
  v_today date := (now() at time zone 'Asia/Shanghai')::date;
  v_start date := v_today - (v_days - 1);
  v_result jsonb;
begin
  v_ip := public.sunny_kids_client_ip();
  v_rl := public.sunny_kids_rate_limit('stats:' || v_ip, 60, 3600);
  if not coalesce((v_rl ->> 'allowed')::boolean, false) then
    return jsonb_build_object('ok', false, 'error', 'rate_limited', 'retry_after', v_rl -> 'retry_after');
  end if;
  v_rl := public.sunny_kids_rate_blocked('stats-fail:' || v_ip, 5, 3600);
  if not coalesce((v_rl ->> 'allowed')::boolean, false) then
    return jsonb_build_object('ok', false, 'error', 'rate_limited', 'retry_after', v_rl -> 'retry_after');
  end if;

  select value into v_hash from public.sunny_kids_admin_config where key = 'admin_password_hash';
  if v_hash is null or coalesce(p_password, '') = '' or extensions.crypt(p_password, v_hash) <> v_hash then
    perform public.sunny_kids_rate_hit('stats-fail:' || v_ip, 3600);
    return jsonb_build_object('ok', false, 'error', 'invalid_password');
  end if;
  perform public.sunny_kids_rate_reset('stats-fail:' || v_ip);

  with day_series as (
    select generate_series(v_start, v_today, interval '1 day')::date as d
  ),
  daily_agg as (
    select
      ds.d as visit_date,
      count(distinct v.device_id)::int as uv,
      count(v.id) filter (where v.event_type = 'pageview')::int as pv,
      count(v.id)::int as events
    from day_series ds
    left join public.sunny_kids_visits v on v.visit_date = ds.d
    group by ds.d
    order by ds.d
  ),
  summary_agg as (
    select
      count(distinct device_id) filter (where visit_date = v_today)::int as today_uv,
      count(*) filter (where visit_date = v_today and event_type = 'pageview')::int as today_pv,
      count(*) filter (where visit_date = v_today)::int as today_events,
      count(distinct device_id) filter (where visit_date >= v_start)::int as period_uv,
      count(*) filter (where visit_date >= v_start and event_type = 'pageview')::int as period_pv,
      count(*) filter (where visit_date >= v_start)::int as period_events,
      count(distinct device_id)::int as total_uv,
      count(*) filter (where event_type = 'pageview')::int as total_pv,
      count(*)::int as total_events
    from public.sunny_kids_visits
  ),
  platform_agg as (
    select coalesce(platform, 'unknown') as name,
           count(*) filter (where event_type = 'pageview')::int as pv,
           count(distinct device_id)::int as uv
    from public.sunny_kids_visits
    where visit_date >= v_start
    group by 1
    order by uv desc, pv desc
  ),
  device_agg as (
    select coalesce(device_label, 'unknown') as name,
           count(*) filter (where event_type = 'pageview')::int as pv,
           count(distinct device_id)::int as uv
    from public.sunny_kids_visits
    where visit_date >= v_start
    group by 1
    order by uv desc, pv desc
    limit 10
  ),
  tab_agg as (
    select coalesce(target, 'unknown') as name, count(*)::int as count
    from public.sunny_kids_visits
    where visit_date >= v_start and event_type = 'tab_switch'
    group by 1
    order by count desc
    limit 10
  ),
  event_agg as (
    select event_type as name, count(*)::int as count
    from public.sunny_kids_visits
    where visit_date >= v_start
    group by 1
    order by count desc
    limit 10
  ),
  book_agg as (
    select coalesce(target, 'unknown') as name, count(*)::int as count
    from public.sunny_kids_visits
    where visit_date >= v_start and event_type = 'book_pass'
    group by 1
    order by count desc
    limit 10
  ),
  recent_dev as (
    select
      left(device_id, 8) as device_short,
      max(platform) as platform,
      max(device_label) as device_label,
      max(age_level) as age_level,
      max(created_at) as last_seen,
      count(*)::int as events_count,
      count(*) filter (where event_type = 'pageview')::int as pv_count
    from public.sunny_kids_visits
    group by device_id
    order by max(created_at) desc
    limit 20
  )
  select jsonb_build_object(
    'summary', (select to_jsonb(summary_agg) from summary_agg),
    'daily', coalesce((select jsonb_agg(to_jsonb(daily_agg)) from daily_agg), '[]'::jsonb),
    'platforms', coalesce((select jsonb_agg(to_jsonb(platform_agg)) from platform_agg), '[]'::jsonb),
    'devices', coalesce((select jsonb_agg(to_jsonb(device_agg)) from device_agg), '[]'::jsonb),
    'top_tabs', coalesce((select jsonb_agg(to_jsonb(tab_agg)) from tab_agg), '[]'::jsonb),
    'top_events', coalesce((select jsonb_agg(to_jsonb(event_agg)) from event_agg), '[]'::jsonb),
    'top_books', coalesce((select jsonb_agg(to_jsonb(book_agg)) from book_agg), '[]'::jsonb),
    'recent_devices', coalesce((select jsonb_agg(to_jsonb(recent_dev)) from recent_dev), '[]'::jsonb),
    'generated_at', now(),
    'days', v_days
  ) into v_result;

  return v_result;
end;
$$;

-- ============================================================
-- 5) RLS / 表权限 / 函数执行权限收紧
-- ============================================================

-- 5.1 表权限：业务表全部收回 anon/authenticated 直接读写（家庭表 / 管理配置只能经 RPC）；
--     埋点表只允许匿名 INSERT，不能 SELECT / UPDATE / DELETE / TRUNCATE。
revoke all on table public.sunny_kids_families from public, anon, authenticated;
revoke all on table public.sunny_kids_admin_config from public, anon, authenticated;
revoke all on table public.sunny_kids_visits from public, anon, authenticated;
revoke all on sequence public.sunny_kids_visits_id_seq from public, anon, authenticated;
grant insert on table public.sunny_kids_visits to anon, authenticated;
grant usage on sequence public.sunny_kids_visits_id_seq to anon, authenticated;

alter table public.sunny_kids_families enable row level security;
alter table public.sunny_kids_admin_config enable row level security;
alter table public.sunny_kids_visits enable row level security;

-- 5.2 埋点 INSERT 策略：事件白名单 + 设备号格式，避免匿名塞任意内容
drop policy if exists sk_visits_anon_insert on public.sunny_kids_visits;
create policy sk_visits_anon_insert
  on public.sunny_kids_visits
  for insert
  to anon, authenticated
  with check (
    char_length(device_id) between 8 and 64
    and device_id ~ '^[A-Za-z0-9_-]+$'
    and event_type in ('pageview', 'tab_switch', 'word_click', 'book_pass', 'shadow_pass', 'game_pass', 'daily_done', 'error', 'crash')
    and (age_level is null or age_level in ('starter', 'explorer'))
  );

-- 5.3 函数权限：只有 4 个对外 RPC 允许 anon/authenticated 执行；其余内部函数全部收回（包括 PUBLIC 默认授权）
revoke all on function public.sunny_kids_create_family(text, jsonb, jsonb) from public, anon, authenticated;
revoke all on function public.sunny_kids_pull_family(text) from public, anon, authenticated;
revoke all on function public.sunny_kids_push_family(text, jsonb, jsonb) from public, anon, authenticated;
revoke all on function public.sunny_kids_get_stats(text, integer) from public, anon, authenticated;
revoke all on function public.sunny_kids_hash_sync_code(text) from public, anon, authenticated;
revoke all on function public.sunny_kids_client_ip() from public, anon, authenticated;
revoke all on function public.sunny_kids_rate_limit(text, integer, integer) from public, anon, authenticated;
revoke all on function public.sunny_kids_rate_blocked(text, integer, integer) from public, anon, authenticated;
revoke all on function public.sunny_kids_rate_hit(text, integer) from public, anon, authenticated;
revoke all on function public.sunny_kids_rate_reset(text) from public, anon, authenticated;
revoke all on function public.sunny_kids_cleanup(integer) from public, anon, authenticated;

grant execute on function public.sunny_kids_create_family(text, jsonb, jsonb) to anon, authenticated;
grant execute on function public.sunny_kids_pull_family(text) to anon, authenticated;
grant execute on function public.sunny_kids_push_family(text, jsonb, jsonb) to anon, authenticated;
grant execute on function public.sunny_kids_get_stats(text, integer) to anon, authenticated;
