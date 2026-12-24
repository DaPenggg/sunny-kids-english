-- ============================================================================
-- Sunny Kids 基线快照（加固前线上 schema 导出）
-- 项目: lvuplskcyibehuqntgrg
-- 来源: supabase_migrations.schema_migrations 中已执行的
--       20261220034526_sunny_kids_analytics
--       20261220150719_sunny_kids_family_sync
--       以及加固前对 pg_class / pg_proc / pg_policies 的目录查询。
-- 说明:
--   1) 本文件仅用于审计追溯，记录 20261224020000_sunny_kids_hardening.sql 之前的状态。
--      请勿在已加固的库上直接重复执行（会恢复旧函数、宽权限与 with check (true) 策略）。
--   2) 旧迁移里包含一条 admin_config 的初始化 INSERT（带管理员密码明文/哈希），
--      属于敏感数据，不在本快照中复现；该行数据已在库中，不在 DDL 追溯范围。
--   3) 加固前观察到的默认 ACL（anon / authenticated）：
--      - sunny_kids_families / sunny_kids_admin_config: Dxtm（无 SELECT/INSERT）
--      - sunny_kids_visits: anon/authenticated = aDxtm（仅 INSERT + 多余权限）
--      - sunny_kids_visits_id_seq: anon/authenticated = rU（SELECT + USAGE）
--      - 4 个 RPC + hash 函数均对 PUBLIC/anon/authenticated 可执行
-- ============================================================================

-- ---------- 表与索引 ----------
create table if not exists public.sunny_kids_visits (
  id bigserial primary key,
  device_id text not null check (char_length(device_id) between 4 and 64),
  visit_date date not null default ((now() at time zone 'Asia/Shanghai')::date),
  platform text not null default 'web' check (char_length(platform) <= 24),
  event_type text not null check (char_length(event_type) between 2 and 32),
  target text check (target is null or char_length(target) <= 80),
  age_level text check (age_level is null or age_level in ('starter', 'explorer')),
  referrer text check (referrer is null or char_length(referrer) <= 120),
  device_label text check (device_label is null or char_length(device_label) <= 64),
  created_at timestamptz not null default now()
);

create index if not exists idx_sk_visits_date on public.sunny_kids_visits (visit_date desc);
create index if not exists idx_sk_visits_device_date on public.sunny_kids_visits (device_id, visit_date);
create index if not exists idx_sk_visits_event_date on public.sunny_kids_visits (event_type, visit_date);

alter table public.sunny_kids_visits enable row level security;

create policy sk_visits_anon_insert
  on public.sunny_kids_visits
  for insert
  to anon, authenticated
  with check (true);

create table if not exists public.sunny_kids_admin_config (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

alter table public.sunny_kids_admin_config enable row level security;

create table if not exists public.sunny_kids_families (
  id uuid primary key default gen_random_uuid(),
  sync_code_hash text not null unique,
  profiles_json jsonb not null default '[]'::jsonb,
  progress_json jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

alter table public.sunny_kids_families enable row level security;

-- ---------- 函数（加固前） ----------
create or replace function public.sunny_kids_hash_sync_code(p_code text)
returns text
language sql
immutable
as $$
  select encode(
    extensions.digest(regexp_replace(upper(trim(coalesce(p_code, ''))), '[^A-Z0-9]', '', 'g'), 'sha256'),
    'hex'
  );
$$;

create or replace function public.sunny_kids_create_family(
  p_sync_code text,
  p_profiles jsonb,
  p_progress jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_clean text := regexp_replace(upper(trim(coalesce(p_sync_code, ''))), '[^A-Z0-9]', '', 'g');
  v_hash text;
  v_updated timestamptz;
begin
  if char_length(v_clean) < 6 or char_length(v_clean) > 16 then
    raise exception 'invalid_sync_code' using errcode = '22023';
  end if;
  v_hash := public.sunny_kids_hash_sync_code(v_clean);

  insert into public.sunny_kids_families (sync_code_hash, profiles_json, progress_json, updated_at)
  values (v_hash, coalesce(p_profiles, '[]'::jsonb), coalesce(p_progress, '{}'::jsonb), now())
  on conflict (sync_code_hash) do update
    set profiles_json = excluded.profiles_json,
        progress_json = excluded.progress_json,
        updated_at = now()
  returning updated_at into v_updated;

  return jsonb_build_object('ok', true, 'updated_at', v_updated);
end;
$$;

create or replace function public.sunny_kids_pull_family(p_sync_code text)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_clean text := regexp_replace(upper(trim(coalesce(p_sync_code, ''))), '[^A-Z0-9]', '', 'g');
  v_hash text;
  v_row record;
begin
  if char_length(v_clean) < 6 or char_length(v_clean) > 16 then
    raise exception 'invalid_sync_code' using errcode = '22023';
  end if;
  v_hash := public.sunny_kids_hash_sync_code(v_clean);

  select profiles_json, progress_json, updated_at
    into v_row
    from public.sunny_kids_families
   where sync_code_hash = v_hash;

  if not found then
    raise exception 'family_not_found' using errcode = 'P0002';
  end if;

  return jsonb_build_object(
    'ok', true,
    'profiles', v_row.profiles_json,
    'progress', v_row.progress_json,
    'updated_at', v_row.updated_at
  );
end;
$$;

create or replace function public.sunny_kids_push_family(
  p_sync_code text,
  p_profiles jsonb,
  p_progress jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_clean text := regexp_replace(upper(trim(coalesce(p_sync_code, ''))), '[^A-Z0-9]', '', 'g');
  v_hash text;
  v_updated timestamptz;
begin
  if char_length(v_clean) < 6 or char_length(v_clean) > 16 then
    raise exception 'invalid_sync_code' using errcode = '22023';
  end if;
  v_hash := public.sunny_kids_hash_sync_code(v_clean);

  update public.sunny_kids_families
     set profiles_json = coalesce(p_profiles, '[]'::jsonb),
         progress_json = coalesce(p_progress, '{}'::jsonb),
         updated_at = now()
   where sync_code_hash = v_hash
   returning updated_at into v_updated;

  if not found then
    raise exception 'family_not_found' using errcode = 'P0002';
  end if;

  return jsonb_build_object('ok', true, 'updated_at', v_updated);
end;
$$;

create or replace function public.sunny_kids_get_stats(p_password text, p_days integer default 30)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_hash text;
  v_days integer := greatest(1, least(coalesce(p_days, 30), 365));
  v_today date := (now() at time zone 'Asia/Shanghai')::date;
  v_start date := v_today - (v_days - 1);
  v_result jsonb;
begin
  select value into v_hash from public.sunny_kids_admin_config where key = 'admin_password_hash';
  if v_hash is null or coalesce(p_password, '') = '' or extensions.crypt(p_password, v_hash) <> v_hash then
    raise exception 'invalid_password' using errcode = '28P01';
  end if;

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

-- ---------- 加固前授权（来自旧迁移 statements） ----------
grant usage on schema public to anon, authenticated;
grant insert on public.sunny_kids_visits to anon, authenticated;
grant usage, select on sequence public.sunny_kids_visits_id_seq to anon, authenticated;
grant execute on function public.sunny_kids_get_stats(text, integer) to anon, authenticated;
grant execute on function public.sunny_kids_create_family(text, jsonb, jsonb) to anon, authenticated;
grant execute on function public.sunny_kids_pull_family(text) to anon, authenticated;
grant execute on function public.sunny_kids_push_family(text, jsonb, jsonb) to anon, authenticated;
-- sunny_kids_hash_sync_code 未显式授权，因 PostgreSQL 默认 PUBLIC 可执行，实际 anon/authenticated 也可执行。
