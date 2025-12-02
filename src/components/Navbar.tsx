import React from 'react'
import Logo from '../../assets/logo.svg'
export default function Navbar(){
  return (
    <header className="bg-white/80 backdrop-blur sticky top-0 z-40 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src="/assets/logo.svg" alt="logo" className="nav-logo"/>
          <span className="font-semibold text-lg">BNESTA</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-slate-600">
          <a href="#services" className="hover:text-slate-900">Services</a>
          <a href="#about" className="hover:text-slate-900">About</a>
          <a href="#contact" className="hover:text-slate-900">Contact</a>
          <button className="bg-gradient-to-r from-[var(--accent-from)] to-[var(--accent-to)] text-white px-4 py-2 rounded-lg shadow-md hover:scale-105">Get Started</button>
        </nav>
        <div className="md:hidden">☰</div>
      </div>
    </header>
  )
}
