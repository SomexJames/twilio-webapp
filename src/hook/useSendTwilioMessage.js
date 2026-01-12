import axios from "axios";
import {toCredentials, useAuthentication} from "../context/AuthenticationProvider";
import { useSettings } from "../context/SettingsProvider";
import { buildTwilioApiUrl } from "../util/twilio";

export const useSendTwilioMessage = ({ onSuccess = () => {},
                                onError = () => {},
                                onComplete = () => {}
                              }) => {

  const [authentication] = useAuthentication()
  const [settings] = useSettings()
  const credentials = toCredentials(authentication)

  const request = ({to, from, body}) => {
    const data = new URLSearchParams()
    data.append('To', to)
    data.append('From', from)
    data.append('Body', body)

    const url = buildTwilioApiUrl(settings, `/Accounts/${authentication.accountSid}/Messages.json`)
    axios.post(url, data , {
        auth: credentials,
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
      })
      .then(response => onSuccess(response))
      .catch(error => onError(error))
      .then(() => onComplete())
  }

  return request
}
