import React from 'react'
import './App.css'
import Navbar from './frontend/Navbar'
import AboutUs from './frontend/AboutUs'
import Gallery from './frontend/Gallery'
import Services from './frontend/Services'
import Team from './frontend/Team'
import ContactUs from './frontend/ContactUs'
import Footer from './frontend/Footer'
import Slider from './frontend/Slider'
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {

  return (
    <>
      <BrowserRouter>
        <div className='bg-slate-300 h-[100vh]'>
          <Navbar />
          <Routes>
            <Route path='/' element={<Slider />} />
            <Route path='/about' element={<AboutUs />} />
            <Route path='/gallery' element={<Gallery />} />
            <Route path='/service' element={<Services />} />
            <Route path='/team' element={<Team />} />
            <Route path='/contact' element={<ContactUs />} />
          </Routes>
          <Footer/>
        </div>
      </BrowserRouter>
      {/* <Navbar/>
     <Slider/>
     <AboutUs/>
     <Gallery/>
     <Services/>
     <Team/>
    <ContactUs/>
    <Footer/> */}
    </>
  )
}

export default App
