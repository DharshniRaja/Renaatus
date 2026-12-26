export const publicAsset = (path) => {
  if (!path || /^https?:\/\//i.test(path) || /^data:/i.test(path)) return path

  const base = import.meta.env.BASE_URL || '/'
  const normalizedPath = path.startsWith('/') ? path : `/${path}`

  if (base !== '/' && normalizedPath.startsWith(base)) return normalizedPath
  return `${base}${normalizedPath.slice(1)}`
}
