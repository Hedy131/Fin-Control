import React from 'react'
import ReactDOM from 'react-dom/client'
import { App } from './App'
import './index.css'

const storedTheme = localStorage.getItem('fincontrol-theme')
if (storedTheme === 'light') {
  document.documentElement.classList.add('light')
} else {
  document.documentElement.classList.remove('light')
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
