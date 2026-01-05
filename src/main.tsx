import { createRoot } from 'react-dom/client'
import './index.css'
import './nocodex.css'
import App from '@/components/App.tsx'
import { ScopeProvider } from '@nocodex'

createRoot(document.getElementById('app-root')!).render(
  <ScopeProvider>
    <App />
  </ScopeProvider>
)
