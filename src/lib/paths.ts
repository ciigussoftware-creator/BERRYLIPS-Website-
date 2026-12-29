const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");

/** Prefix public assets when the site is hosted below a repository path. */
export function assetPath(path: string): string {
  if (!path.startsWith("/") || path.startsWith("//") || !basePath) return path;
  return path.startsWith(`${basePath}/`) ? path : `${basePath}${path}`;
}
