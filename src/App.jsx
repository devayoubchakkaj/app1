import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Profile from './Profile'
import AboutMe from './AboutMe'
import Box from './Box'
import ProfileImage from './ProfileImage'
import Skills from './Skills'
import Message from './Message'
import Counter from './Counter'
import ToggleText from './ToggleText'
import NameInput from './NameInput'

function App() {
  
  return (
    <>
      <Profile/>
      <AboutMe/>
      <Box/>
      <ProfileImage/>
      <Skills/>
      <Message/>
      <Counter/>
      <ToggleText/>
      <NameInput/>
    </>
  )
}

export default App
