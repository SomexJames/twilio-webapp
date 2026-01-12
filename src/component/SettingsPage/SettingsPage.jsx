import { useState } from "react";
import DefaultLayout from "../DefaultLayout/DefaultLayout";
import InputField from "../InputField/InputField";
import { useSettings } from "../../context/SettingsProvider";
import { normalizeSettings } from "../../config/settings";

const SettingsPage = () => {
  const [settings, setSettings] = useSettings()
  const [formState, setFormState] = useState(settings)

  const updateField = (key) => (value) => {
    setFormState((prev) => ({ ...prev, [key]: value }))
  }

  const handleSave = () => {
    setSettings(normalizeSettings(formState))
  }

  const handleReset = () => {
    setFormState(settings)
  }

  return (
    <DefaultLayout>
      <h4>Settings</h4>
      <div className="form-group">
        <InputField
          label="Twilio API Base URL"
          placeholder="https://api.twilio.com"
          value={formState.apiBaseUrl}
          onChange={updateField('apiBaseUrl')}
        />
        <InputField
          label="Twilio API Version"
          placeholder="2010-04-01"
          value={formState.apiVersion}
          onChange={updateField('apiVersion')}
        />
        <InputField
          label="Twilio Sync Base URL"
          placeholder="https://sync.twilio.com/v1"
          value={formState.syncBaseUrl}
          onChange={updateField('syncBaseUrl')}
        />
        <InputField
          label="Sync Service Name"
          placeholder="twilio_sms_web"
          value={formState.syncServiceName}
          onChange={updateField('syncServiceName')}
        />
        <InputField
          label="Sync Service Page Size"
          placeholder="20"
          value={String(formState.syncPageSize ?? '')}
          onChange={updateField('syncPageSize')}
        />
      </div>
      <div className="btn-group">
        <button className="btn btn-primary" onClick={handleSave}>Save</button>
        <button className="btn" onClick={handleReset}>Reset</button>
      </div>
    </DefaultLayout>
  )
}

export default SettingsPage
