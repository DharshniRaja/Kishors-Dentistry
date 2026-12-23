
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import App from './App.jsx'
import KidsZone from './KidsZone.jsx'
import Invisalign from './Invisalign.jsx'
import AwardsAchievements from './AwardsAchievements.jsx'
import Contact from './Contact.jsx'
import Chatbot from './Chatbot.jsx'

const pathname = window.location.pathname.replace(/\/+$/, '') || '/'

let Page = App

switch (pathname) {
  case '/kids-zone':
    Page = KidsZone
    break

  case '/invisalign':
    Page = Invisalign
    break

  case '/awards-achievements':
    Page = AwardsAchievements
    break

  case '/contact':
    Page = Contact
    break

  default:
    Page = App
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Page />
    <Chatbot />
  </StrictMode>
)
