import React, {useState, useEffect} from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import WelcomePopup from './components/WelcomePopup'
import Footer from './components/Footer'

export default function App(){
  const [showPopup,setShowPopup]=useState(true)
  useEffect(()=>{ const t=setTimeout(()=>setShowPopup(false),5000); return ()=>clearTimeout(t)},[])
  return (
    <div className="font-sans text-slate-800">
      <Navbar />
      <Hero />
      <Services />
      <Footer />
      {showPopup && <WelcomePopup onClose={()=>setShowPopup(false)}/>}
    </div>
  )
}
