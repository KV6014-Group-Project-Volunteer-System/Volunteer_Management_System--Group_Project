import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import {ErrorBoundary} from 'react-error-boundary'
import fallback_message from './errors/FallbackMessage.jsx'
// import './assets/main.css' //TODO: Uncomment this import

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary FallbackComponent={fallback_message}>
      <App/>
    </ErrorBoundary>
  </StrictMode>,
)