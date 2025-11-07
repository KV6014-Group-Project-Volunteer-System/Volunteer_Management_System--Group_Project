import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './components/authentication/AuthenticationPage.jsx'
import {ErrorBoundary} from 'react-error-boundary'
import fallback_message from './errors/FallbackMessage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary FallbackComponent={fallback_message}>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)
