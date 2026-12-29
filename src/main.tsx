import React from 'react'
import ReactDOM from 'react-dom/client'
import { I18nextProvider } from 'react-i18next'
import App from './app/App'
import './styles/index.css'
import { initAnalytics } from './lib/mixpanel'
import { keepFresh, scriptGone } from './lib/freshTab'
import i18n from './i18n'

initAnalytics()
keepFresh(scriptGone(import.meta.url))

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <I18nextProvider i18n={i18n}>
      <App />
    </I18nextProvider>
  </React.StrictMode>
)
