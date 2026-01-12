import axios from "axios";
import { Authentication, toCredentials } from "../context/AuthenticationProvider";
import { defaultSettings, normalizeSettings } from "../config/settings";
import { buildTwilioApiUrl } from "../util/twilio";

const buildUrl = (settings = defaultSettings, accountSid = '', pageSize = 8, pageNumber = 0) =>
  buildTwilioApiUrl(settings, `/Accounts/${accountSid}/IncomingPhoneNumbers.json?Beta=false&PageSize=${pageSize}&Page=${pageNumber}`)


export const getTwilioPhoneNumbers = async (authentication = new Authentication(), pageSize = 50, pageNumber = 0, settings = defaultSettings) => {
  const normalizedSettings = normalizeSettings(settings)
  return axios.get(
    buildUrl(normalizedSettings, authentication.accountSid, pageSize, pageNumber),
    { auth: toCredentials(authentication) })
}


export const getAllTwilioPhoneNumbers = async (authentication = new Authentication(), pageSize = 50, accumulator = [], settings = defaultSettings) => {
    const currentPage = await getTwilioPhoneNumbers(authentication, pageSize, accumulator.length, settings)
    const accumulatedPages = [...accumulator, currentPage]
    
    if(currentPage?.data?.next_page_uri !== null) {
      return await getAllTwilioPhoneNumbers(authentication, pageSize, accumulatedPages, settings)
    }
  
    return accumulatedPages
}
