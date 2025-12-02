import React from 'react'
export default function Footer(){
  return (
    <footer className="py-12">
      <div className="max-w-6xl mx-auto px-6 text-center text-slate-500">
        © {new Date().getFullYear()} Bnesta. All rights reserved.
      </div>
    </footer>
  )
}
