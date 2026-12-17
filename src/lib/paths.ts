const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix an internal root-relative path with Astro's configured base. */
export function withBase(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  return `${base}${path}` || '/';
}
