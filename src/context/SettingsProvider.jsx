import React, { useContext, useEffect, useState } from "react";
import { defaultSettings, normalizeSettings } from "../config/settings";

const STORAGE_KEY = 'twilioSmsWebSettings'

const loadSettings = () => {
  if (typeof window === 'undefined') {
    return defaultSettings
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) {
      return defaultSettings
    }

    return normalizeSettings(JSON.parse(stored))
  } catch (err) {
    return defaultSettings
  }
}

const SettingsReadContext = React.createContext(defaultSettings)
const SettingsWriteContext = React.createContext(() => {})

export const useSettings = () => {
  const value = useContext(SettingsReadContext)
  const setValue = useContext(SettingsWriteContext)
  return [value, setValue]
}

export const SettingsProvider = ({ children }) => {
  const [value, setValue] = useState(loadSettings)

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
  }, [value])

  return (
    <SettingsReadContext.Provider value={value}>
      <SettingsWriteContext.Provider value={setValue}>
        {children}
      </SettingsWriteContext.Provider>
    </SettingsReadContext.Provider>
  )
}
