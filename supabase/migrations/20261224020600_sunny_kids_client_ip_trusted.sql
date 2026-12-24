-- 修复限流 IP 取值：不信任客户端可伪造的 X-Forwarded-For 第一项。
-- 线上请求头实测（PostgREST request.headers）：
--   sb-forwarded-for / cf-connecting-ip 由 Supabase 边缘 / Cloudflare 覆盖为真实 IP；
--   x-forwarded-for 保留客户端自带头，但真实 IP 追加在最后一项。
-- 取值顺序：sb-forwarded-for -> cf-connecting-ip -> x-real-ip -> x-forwarded-for 最后一项。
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
  if v_headers is not null then
    v_ip := btrim(coalesce(v_headers ->> 'sb-forwarded-for', ''));
    if v_ip = '' then
      v_ip := btrim(coalesce(v_headers ->> 'cf-connecting-ip', ''));
    end if;
    if v_ip = '' then
      v_ip := btrim(coalesce(v_headers ->> 'x-real-ip', ''));
    end if;
    if v_ip = '' then
      v_ip := btrim(regexp_replace(coalesce(v_headers ->> 'x-forwarded-for', ''), '^.*,', ''));
    end if;
    v_ip := regexp_replace(coalesce(v_ip, ''), '[^0-9A-Fa-f:.]', '', 'g');
  end if;
  if coalesce(v_ip, '') = '' then
    v_ip := 'unknown';
  end if;
  return left(v_ip, 64);
end;
$$;

revoke all on function public.sunny_kids_client_ip() from public, anon, authenticated;
