export const defaultSettings = {
  apiBaseUrl: 'https://api.twilio.com',
  apiVersion: '2010-04-01',
  syncBaseUrl: 'https://sync.twilio.com/v1',
  syncServiceName: 'twilio_sms_web',
  syncPageSize: 20
}

export const normalizeSettings = (settings = {}) => {
  const syncPageSize = Number(settings.syncPageSize)

  return {
    ...defaultSettings,
    ...settings,
    syncPageSize: Number.isFinite(syncPageSize) && syncPageSize > 0
      ? syncPageSize
      : defaultSettings.syncPageSize
  }
}
