import React from 'react'
export default function Hero(){
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-12">
        <div className="lg:w-1/2">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Grow your startup with expert business services
          </h1>
          <p className="mt-4 text-slate-600 max-w-xl">Tailored solutions for funding, compliance, marketing and growth.</p>
          <div className="mt-6 flex gap-4">
            <button className="bg-gradient-to-r from-[var(--accent-from)] to-[var(--accent-to)] text-white px-6 py-3 rounded-xl shadow-lg hover:scale-105">Get Started</button>
            <button className="px-6 py-3 rounded-xl border">Learn More</button>
          </div>
        </div>
        <div className="lg:w-1/2">
          <div className="hero-card p-6 bg-white rounded-2xl shadow-xl">
            <div className="placeholder-img">Image Here</div>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-lg text-sm">Stat 1<br/><strong>98%</strong></div>
              <div className="p-4 bg-slate-50 rounded-lg text-sm">Stat 2<br/><strong>24k+</strong></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
