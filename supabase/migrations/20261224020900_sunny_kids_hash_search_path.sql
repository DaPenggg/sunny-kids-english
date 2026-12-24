-- 收紧内部哈希函数的 search_path（清除 security advisor 的 function_search_path_mutable 提示）。
alter function public.sunny_kids_hash_sync_code(text) set search_path = public, extensions;
