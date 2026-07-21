/** Build a URL relative to the configured `base`, safely handling slashes. */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL ?? '/';
  const p = path.startsWith('/') ? path.slice(1) : path;

  if (!p) return base;
  return `${base.replace(/\/$/, '')}/${p}`;
}
