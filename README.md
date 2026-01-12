# Twilio Web App

Twilio Web App uses React.js for sending and viewing SMS messages through Twilio's API.

## Highlights

- **Authentication flows** for account SID + auth token or API key + secret.
- **Message composer** with inbox-style list and media viewer.
- **Configurable settings** for Twilio API/Sync endpoints and service names.

## Details

### `App.js`
- Providers to make settings/auth states global
- Routers to define and navigate page paths
```jsx
      <SettingsProvider>
        <AuthenticationProvider><ComposerProvider>
          <HashRouter>
            <Switch>
              <Route exact path="/" component={AuthenticationPage}/>
              <Route path="/authentication" component={AuthenticationPage}/>
              <Route path="/authentication-token" component={AuthenticationAuthTokenPage}/>
              <Route path="/authentication-api-key" component={AuthenticationApiKeyPage}/>
              <Route path="/phone-numbers" component={MessagesPage}/>
              <Route path="/notifications" component={NotificationsPage}/>
              <Route path="/settings" component={SettingsPage}/>
            </Switch>
          </HashRouter>
        </ComposerProvider></AuthenticationProvider>
      </SettingsProvider>
```



### `AuthenticationProvider.jsx` stores credentials and maps them to HTTP auth headers.
- Stores credentials to use in HTTP authentication headers
```jsx
export const toCredentials = (authentication) => {
  switch (authentication.type) {
    case AuthenticationMethod.API_KEY:
      return {username: authentication.apiKey, password: authentication.apiSecret}
    case AuthenticationMethod.AUTH_TOKEN:
      return {username: authentication.accountSid, password: authentication.authToken}
    default:
      return {username: '', password: ''}
  }
}
```


### `util/twilio.js`
```js
export const buildTwilioApiUrl = (settings, path = '') => {
  const base = `${normalizeBaseUrl(settings.apiBaseUrl)}/${settings.apiVersion}`
  return joinUrl(base, path)
}
```
### `hook/useGetTwilioMessages.js`
- Modular hooks for API requests
- Easily testable and reusable
```js
const request = async ({ phoneNumber }) => {
    const url = buildTwilioApiUrl(settings, `/Accounts/${authentication.accountSid}/Messages.json`)
    const fromResult = await axios.get(url,
      {
        auth: credentials,
        params: { From: phoneNumber }
      })
    const toResult = await axios.get(url,
      {
        auth: credentials,
        params: { To: phoneNumber }
      })
    const result = []
      .concat(fromResult.data.messages)
      .concat(toResult.data.messages)
    return result.sort(sortByDate)
  }
```



### `config/settings.js`
- Change API base URLs and service names
- Point the app at different Twilio environments without needing to rebuild
```jsx
export const defaultSettings = {
  apiBaseUrl: 'https://api.twilio.com',
  apiVersion: '2010-04-01',
  syncBaseUrl: 'https://sync.twilio.com/v1',
  syncServiceName: 'twilio_sms_web',
  syncPageSize: 20
}
```


> **Note:** Settings are saved to `localStorage` and are used by all Twilio API hooks.

## Project Structure

```
public/                 # HTML template and static assets
src/
  component/            # UI components and pages
  config/               # Default settings and normalization
  context/              # React Context providers
  hook/                 # Twilio API hooks
  util/                 # Shared helpers
  App.js                # Top-level routes/providers
  index.js              # Entry point
```

### Key Directories

- **`src/component/`**: Page-level screens such as Authentication, Messages, Notifications, and Settings.
- **`src/hook/`**: Hooks for fetching messages, media, and phone numbers, plus sending SMS.
- **`src/context/`**: Providers for authentication state, message composition state, and app settings.
- **`src/config/`**: Default settings and validation/normalization helpers.
- **`src/util/`**: Twilio URL helpers to keep API URL construction consistent.



## Local Development

### Prerequisites

- Node.js 16+ recommended
- npm 8+

### Install

```
npm install
```

### Run

```
npm start
```

The app will be available at [http://localhost:3000](http://localhost:3000).

### Build

```
npm run build
```

### Test

```
npm test
```

## Usage Guide

1. **Open Authentication**
   - Choose Auth Token or API Key authentication.
2. **Sign In**
   - Enter your Account SID and credentials.
3. **Select a Phone Number**
   - Choose from your Twilio incoming phone numbers.
4. **Compose and Send Messages**
   - Write a message and send it to a recipient.
5. **Manage Notifications (Optional)**
   - Use the Notifications screen to create/find the Sync service.



## Tech Stack

- React 17
- Create React App
- Axios
- React Router

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### `npm test`

Launches the test runner in the interactive watch mode.

### `npm run build`

Builds the app for production to the `build` folder.