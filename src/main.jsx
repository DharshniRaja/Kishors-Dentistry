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
const Page = pathname === '/kids-zone'
  ? KidsZone
  : pathname === '/invisalign'
    ? Invisalign
    : pathname === '/awards-achievements'
      ? AwardsAchievements
      : pathname === '/contact'
        ? Contact
        : App

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Page />
    <Chatbot />
  </StrictMode>,
)
