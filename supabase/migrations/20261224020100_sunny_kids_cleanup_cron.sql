-- 定时清理：每天 03:17 (UTC) 调用 sunny_kids_cleanup(500)
-- 删除过期超过 7 天的家庭同步记录，以及 2 天前的限流窗口。
-- 依赖 pg_cron 扩展（已在 lvuplskcyibehuqntgrg 安装，schema=pg_catalog，版本 1.6.4）。
-- 若 pg_cron 不可用，可省略本文件：create_family 内也会顺手调用 sunny_kids_cleanup(20) 作为兜底。

create extension if not exists pg_cron;

select cron.schedule(
  'sunny-kids-cleanup',
  '17 3 * * *',
  'select public.sunny_kids_cleanup(500)'
);
