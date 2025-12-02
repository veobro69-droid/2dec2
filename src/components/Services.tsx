import React, {useEffect, useRef} from 'react'
const items = [
  'Startup India Certificates','Seed Funding Consultancy','Tax Exemption','ISO Certificate',
  'IEC Certificate','MSME Certificate','Grant Funds','Business Loan',
  'Project Loan','CGTMSE','CGSS','Mudra Loan','Agricultural Loan','FSSAI','Digital Marketing','Website Development'
]
export default function Services(){
  const ref = useRef(null)
  useEffect(()=>{
    const el = ref.current as any
    if(!el) return
    Array.from(el.querySelectorAll('.service-card')).forEach((c,i)=> setTimeout(()=>c.classList.add('enter'), i*60))
  },[])
  return (
    <section id="services" className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold">Our Services</h2>
          <p className="text-slate-600">Comprehensive solutions for every stage of your business journey</p>
        </div>
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((it,idx)=>(
            <div key={idx} className="service-card bg-white p-6">
              <div className="icon-circle bg-gradient-to-br from-sky-400 to-violet-400 mb-4 mx-auto">
                <div className="text-white font-bold">IC</div>
              </div>
              <h3 className="font-semibold text-center">{it}</h3>
              <p className="text-sm text-slate-500 text-center mt-2">Short description</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
