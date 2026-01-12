export const normalizeBaseUrl = (baseUrl = '') => baseUrl.replace(/\/+$/, '')

export const joinUrl = (baseUrl = '', path = '') => {
  const normalizedBase = normalizeBaseUrl(baseUrl)
  if (!path) {
    return normalizedBase
  }

  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  return `${normalizedBase}${normalizedPath}`
}

export const buildTwilioApiUrl = (settings, path = '') => {
  const base = `${normalizeBaseUrl(settings.apiBaseUrl)}/${settings.apiVersion}`
  return joinUrl(base, path)
}

export const buildTwilioSyncUrl = (settings, path = '') => joinUrl(settings.syncBaseUrl, path)
