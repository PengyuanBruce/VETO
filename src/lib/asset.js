/**
 * Resolve a local asset path against the deployment base path.
 *
 * Vite only rewrites asset URLs it can see at build time (imports, CSS, index.html).
 * Image paths that live in data modules are strings, so they need the base prefix
 * manually — otherwise the site breaks when it is served from a sub-path such as
 * the GitHub Pages project URL.
 */
export function asset(path) {
  if (!path) return path;
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path;
  const base = import.meta.env.BASE_URL || '/';
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

export default asset;
