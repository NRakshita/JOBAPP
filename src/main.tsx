import React from 'react'
import ReactDOM from 'react-dom/client'
import { AppStoreProvider } from '@/store'
import { AppRouter } from '@/router'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppStoreProvider>
      <AppRouter />
    </AppStoreProvider>
  </React.StrictMode>,
)
