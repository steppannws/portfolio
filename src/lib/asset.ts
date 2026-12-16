/** Prefix a public-dir path with Vite's base URL (`/` in production, on stepans.space). */
export function asset(path: string): string {
  return import.meta.env.BASE_URL + path;
}
