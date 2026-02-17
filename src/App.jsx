import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Home from './pages/home'
import About from './pages/about'
import Contact from './pages/contact'
import Layout from './layout/layout'
import SignIn from './pages/signIn'
import SignUp from './pages/signUp'
import Profil from './pages/profil'
import ProfInfo from './pages/profInfo'
import Education from './pages/education'
import Work from './pages/work'
import Skills from './pages/skills'
import PersonalData from './pages/personalData'
import Dizayn from './pages/dizayn'

function App() {
  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/signIn' element={<SignIn/>}/>
        <Route path='/signUp' element={<SignUp/>}/>
        <Route path='/profil' element={<Profil/>}/>
        <Route path='/profInfo' element={<ProfInfo/>}/>
        <Route path='/education' element={<Education/>}/>
        <Route path='/work' element={<Work/>}/>
        <Route path='/skills' element={<Skills/>}/>
        <Route path='/personalData' element={<PersonalData/>}/>
        <Route path='/dizayn' element={<Dizayn/>}/>
        
        </Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
