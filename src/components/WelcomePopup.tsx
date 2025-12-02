import React from 'react'
export default function WelcomePopup({onClose}:{onClose:()=>void}){
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>
      <div className="relative bg-white rounded-2xl p-8 shadow-2xl max-w-md mx-4">
        <h3 className="text-xl font-bold">Welcome to Bnesta</h3>
        <p className="mt-2 text-slate-600">We provide business services and support for startups.</p>
        <div className="mt-4 flex justify-end">
          <button onClick={onClose} className="px-4 py-2 rounded-lg bg-slate-100">Close</button>
        </div>
      </div>
    </div>
  )
}
