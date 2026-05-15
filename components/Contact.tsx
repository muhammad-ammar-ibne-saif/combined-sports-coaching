'use client'
import { useEffect, useRef, useState } from 'react'
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react'

function useInView() {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect() } }, { threshold: 0.05 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return { ref, inView }
}

const programmes = [
  'Saturday Academy','Girls Go Pro','Complete Keeper (GK)',
  'Futsal Fanatics','Holiday Camp','Multi-Sports',
  'Home Ed PE','Team Sessions','Not sure yet',
]

export default function Contact() {
  const { ref, inView } = useInView()
  const [sent, setSent] = useState(false)
  const [selected, setSelected] = useState('')
  const [form, setForm] = useState({ name: '', email: '', phone: '', childAge: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="py-28 bg-[#F7F8F6] relative overflow-hidden" ref={ref}>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5 relative z-10">

        <div className="text-center mb-16">
          <div className={`inline-flex items-center gap-2 mb-4 ${inView ? 'animate-fadeInUp' : 'opacity-0'}`}>
            <div className="w-8 h-px bg-teal-500" />
            <span className="font-sans text-teal-500 text-xs font-semibold uppercase tracking-widest">Get In Touch</span>
            <div className="w-8 h-px bg-teal-500" />
          </div>
          <h2 className={`font-display font-extrabold text-[#0D1B2A] leading-tight mb-4 ${inView ? 'animate-fadeInUp delay-100' : 'opacity-0'}`}
            style={{ fontSize: 'clamp(30px,4.5vw,52px)' }}>
            Ready to Start?
          </h2>
          <p className={`font-sans text-[#0D1B2A]/55 text-base max-w-md mx-auto ${inView ? 'animate-fadeInUp delay-200' : 'opacity-0'}`}>
            Your first session is always free. Reach out below and Sam will get back to you personally — usually same day.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left */}
          <div className={`lg:col-span-2 flex flex-col gap-5 ${inView ? 'animate-slideInLeft delay-200' : 'opacity-0'}`}>
            <div className="bg-[#0D1B2A] rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-teal-500/10 rounded-full blur-xl pointer-events-none" />
              <div className="relative z-10">
                <div className="font-display font-bold text-white text-xl mb-6">Contact Sam directly</div>
                <div className="flex flex-col gap-5">
                  <a href="tel:07718304886" className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-teal-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-500 transition-colors">
                      <Phone size={16} className="text-teal-400 group-hover:text-[#0D1B2A]" />
                    </div>
                    <div>
                      <div className="font-sans text-white/40 text-xs uppercase tracking-wide mb-0.5">Phone</div>
                      <div className="font-sans text-white font-medium text-base">07718 304886</div>
                    </div>
                  </a>
                  <a href="mailto:Sam@combinedsportscoaching.com" className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-teal-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-500 transition-colors">
                      <Mail size={16} className="text-teal-400 group-hover:text-[#0D1B2A]" />
                    </div>
                    <div>
                      <div className="font-sans text-white/40 text-xs uppercase tracking-wide mb-0.5">Email</div>
                      <div className="font-sans text-white font-medium text-sm break-all">Sam@combinedsportscoaching.com</div>
                    </div>
                  </a>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-teal-500/20 flex items-center justify-center flex-shrink-0">
                      <MapPin size={16} className="text-teal-400" />
                    </div>
                    <div>
                      <div className="font-sans text-white/40 text-xs uppercase tracking-wide mb-0.5">Locations</div>
                      <div className="font-sans text-white font-medium text-sm">Runnymede &amp; Surrey Heath</div>
                    </div>
                  </div>
                  <a href="https://www.instagram.com/combinedsportscoaching/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-teal-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-500 transition-colors text-teal-400 group-hover:text-[#0D1B2A] text-lg font-bold">
                      📷
                    </div>
                    <div>
                      <div className="font-sans text-white/40 text-xs uppercase tracking-wide mb-0.5">Instagram</div>
                      <div className="font-sans text-white font-medium text-sm">@combinedsportscoaching</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* WhatsApp */}
            <a
              href="https://wa.me/447718304886?text=Hi%20Sam!%20I%27m%20interested%20in%20booking%20a%20trial%20session."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#1fba59] text-white font-display font-bold text-base px-6 py-5 rounded-3xl flex items-center justify-center gap-3 transition-all duration-200 hover:scale-105"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.954-1.42A9.956 9.956 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a7.946 7.946 0 01-4.333-1.276l-.31-.185-3.22.923.923-3.14-.202-.323A7.944 7.944 0 014 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z"/>
              </svg>
              Message on WhatsApp
            </a>

            {/* Free trial note */}
            <div className="bg-teal-500/10 border border-teal-500/25 rounded-2xl p-5 flex items-start gap-3">
              <CheckCircle2 size={18} className="text-teal-500 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-display font-semibold text-[#0D1B2A] text-sm mb-1">First session is always free</div>
                <div className="font-sans text-[#0D1B2A]/55 text-sm">Come along, meet Sam, try the session — no commitment required.</div>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className={`lg:col-span-3 ${inView ? 'animate-slideInRight delay-300' : 'opacity-0'}`}>
            {sent ? (
              <div className="bg-white border border-[#0D1B2A]/8 rounded-3xl p-14 flex flex-col items-center text-center h-full justify-center min-h-[400px]">
                <div className="w-20 h-20 rounded-full bg-teal-500/15 flex items-center justify-center mb-6">
                  <CheckCircle2 size={36} className="text-teal-500" />
                </div>
                <h3 className="font-display font-bold text-[#0D1B2A] text-3xl mb-3">Message sent!</h3>
                <p className="font-sans text-[#0D1B2A]/55 text-base max-w-sm">
                  Sam will get back to you shortly — usually within a few hours. Looking forward to welcoming you to CSC!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white border border-[#0D1B2A]/8 rounded-3xl p-8 md:p-10 flex flex-col gap-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-sans text-[#0D1B2A]/50 text-xs uppercase tracking-wide block mb-2">Your name</label>
                    <input required type="text" placeholder="Jane Smith"
                      className="w-full bg-[#F7F8F6] border border-[#0D1B2A]/10 rounded-xl px-4 py-3 font-sans text-[#0D1B2A] text-sm placeholder-[#0D1B2A]/25 focus:outline-none focus:border-teal-500 transition-colors"
                      value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                  </div>
                  <div>
                    <label className="font-sans text-[#0D1B2A]/50 text-xs uppercase tracking-wide block mb-2">Email</label>
                    <input required type="email" placeholder="jane@email.com"
                      className="w-full bg-[#F7F8F6] border border-[#0D1B2A]/10 rounded-xl px-4 py-3 font-sans text-[#0D1B2A] text-sm placeholder-[#0D1B2A]/25 focus:outline-none focus:border-teal-500 transition-colors"
                      value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-sans text-[#0D1B2A]/50 text-xs uppercase tracking-wide block mb-2">Phone (optional)</label>
                    <input type="tel" placeholder="07700 000000"
                      className="w-full bg-[#F7F8F6] border border-[#0D1B2A]/10 rounded-xl px-4 py-3 font-sans text-[#0D1B2A] text-sm placeholder-[#0D1B2A]/25 focus:outline-none focus:border-teal-500 transition-colors"
                      value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                  </div>
                  <div>
                    <label className="font-sans text-[#0D1B2A]/50 text-xs uppercase tracking-wide block mb-2">Child&apos;s age</label>
                    <input type="text" placeholder="e.g. 8 years old"
                      className="w-full bg-[#F7F8F6] border border-[#0D1B2A]/10 rounded-xl px-4 py-3 font-sans text-[#0D1B2A] text-sm placeholder-[#0D1B2A]/25 focus:outline-none focus:border-teal-500 transition-colors"
                      value={form.childAge} onChange={e => setForm({...form, childAge: e.target.value})} />
                  </div>
                </div>
                <div>
                  <label className="font-sans text-[#0D1B2A]/50 text-xs uppercase tracking-wide block mb-3">Interested in</label>
                  <div className="flex flex-wrap gap-2">
                    {programmes.map(prog => (
                      <button key={prog} type="button" onClick={() => setSelected(prog === selected ? '' : prog)}
                        className={`font-sans text-xs px-3.5 py-2 rounded-full border transition-all duration-150 ${
                          selected === prog
                            ? 'bg-teal-500 border-teal-500 text-[#0D1B2A] font-semibold'
                            : 'bg-[#F7F8F6] border-[#0D1B2A]/12 text-[#0D1B2A]/55 hover:border-teal-500/50'
                        }`}>
                        {prog}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="font-sans text-[#0D1B2A]/50 text-xs uppercase tracking-wide block mb-2">Message</label>
                  <textarea rows={4} placeholder="Tell us a bit about your child and what you're looking for..."
                    className="w-full bg-[#F7F8F6] border border-[#0D1B2A]/10 rounded-xl px-4 py-3 font-sans text-[#0D1B2A] text-sm placeholder-[#0D1B2A]/25 focus:outline-none focus:border-teal-500 transition-colors resize-none"
                    value={form.message} onChange={e => setForm({...form, message: e.target.value})} />
                </div>
                <button type="submit"
                  className="flex items-center justify-center gap-3 bg-teal-500 hover:bg-teal-600 text-[#0D1B2A] font-display font-bold text-base px-8 py-4 rounded-full transition-all duration-200 hover:scale-[1.02] active:scale-95 mt-2">
                  <Send size={16} />
                  Send Message — First Session is Free
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
