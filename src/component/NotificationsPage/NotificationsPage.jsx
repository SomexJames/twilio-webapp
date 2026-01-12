import DefaultLayout from '../DefaultLayout/DefaultLayout'
import { useAuthentication } from "../../context/AuthenticationProvider"
import { useSettings } from "../../context/SettingsProvider"
import { useHistory } from "react-router-dom"
import axios from "axios";
import { toCredentials } from "../../context/AuthenticationProvider"
import { buildTwilioSyncUrl } from "../../util/twilio"

export const NotificationsPage = () => {
  const [authentication] = useAuthentication()
  const [settings] = useSettings()
  const history = useHistory()

  // TODO: Move this to a router guard
  if (!authentication?.accountSid) {
    history.push('/authentication')
    return null
  }

  const handleRun = async () => {
    const url = buildTwilioSyncUrl(settings, `/Services?PageSize=${settings.syncPageSize}`)
    const resp = await axios.get(url, { auth: toCredentials(authentication) })
    const twilioSmsWebService = resp.data.services.filter(s => s.friendly_name === settings.syncServiceName)[0]
    console.log(`Searched ${settings.syncServiceName} service: ${twilioSmsWebService}`)
    if (!twilioSmsWebService) {
      console.log(`Did not find ${settings.syncServiceName} service, creating one...`)
      const data = new URLSearchParams()
      data.append('FriendlyName', settings.syncServiceName)
      await axios.post(buildTwilioSyncUrl(settings, '/Services'), data, { auth: toCredentials(authentication) })  
    }
    console.log('Services', twilioSmsWebService, resp.data.services)
  }

  return <DefaultLayout>
    <h4>Notifications</h4>
    <button onClick={handleRun}>Sync Notifications</button>
  </DefaultLayout>
}
