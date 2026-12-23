// No-op entry for `vite build`.
//
// Sunny Kids is a classic multi-file app (global scripts, no ES modules), so the
// HTML pipeline must not bundle or hash its assets. This entry gives Rollup
// something to build while `vite.config.js` copies the real app files verbatim
// into dist/. It is removed from the output after the build.
export {};
