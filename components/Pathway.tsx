'use client'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'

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

const steps = [
  {
    number: '01', title: 'Foundation', subtitle: 'Ages 4–7',
    desc: 'First steps in sport. Fun-first sessions building coordination, movement, and a love of the game. Think smiles, not spreadsheets.',
    tags: ['Saturday Academy', 'Multi-Sports', 'Holiday Camps'],
    highlight: false,
  },
  {
    number: '02', title: 'Development', subtitle: 'Ages 7–11',
    desc: 'Technical skills, tactical awareness, and growing confidence. Players begin to understand the game more deeply and find their position.',
    tags: ['Saturday Academy', 'Futsal Fanatics', 'Home Ed PE', '1:1 Coaching'],
    highlight: true,
  },
  {
    number: '03', title: 'Performance', subtitle: 'Ages 11–13',
    desc: 'Elite-level training in specialist programmes. Goalkeeper academy, Girls Go Pro, high-performance camps — the pathway to serious development.',
    tags: ['Girls Go Pro', 'Complete Keeper', 'Performance Camps'],
    highlight: false,
  },
]

export default function Pathway() {
  const { ref, inView } = useInView()

  return (
    <section id="pathway" className="py-28 bg-[#F7F8F6] relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 grass-pattern opacity-50 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5 relative z-10">

        <div className="text-center mb-16">
          <div className={`inline-flex items-center gap-2 mb-4 ${inView ? 'animate-fadeInUp' : 'opacity-0'}`}>
            <div className="w-8 h-px bg-teal-500" />
            <span className="font-sans text-teal-500 text-xs font-semibold uppercase tracking-widest">Player Pathway</span>
            <div className="w-8 h-px bg-teal-500" />
          </div>
          <h2 className={`font-display font-extrabold text-[#0D1B2A] leading-tight mb-4 ${inView ? 'animate-fadeInUp delay-100' : 'opacity-0'}`}
            style={{ fontSize: 'clamp(30px,4.5vw,52px)' }}>
            A Journey, Not Just Sessions
          </h2>
          <p className={`font-sans text-[#0D1B2A]/55 text-base max-w-xl mx-auto ${inView ? 'animate-fadeInUp delay-200' : 'opacity-0'}`}>
            We guide players through a clear development pathway — from their very first session right through to elite training. Every step is intentional.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-16">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className={`relative rounded-3xl p-8 flex flex-col hover-lift ${
                step.highlight ? 'bg-[#0D1B2A]' : 'bg-white border border-[#0D1B2A]/8'
              } ${inView ? 'animate-fadeInUp' : 'opacity-0'}`}
              style={{ animationDelay: `${0.15 + i * 0.15}s` }}
            >
              {step.highlight && (
                <div className="absolute -top-3 left-8">
                  <span className="bg-teal-500 text-[#0D1B2A] font-display font-bold text-xs uppercase tracking-wider px-4 py-1.5 rounded-full">Most popular</span>
                </div>
              )}
              <div className={`font-bebas text-8xl leading-none mb-2 ${step.highlight ? 'text-teal-500/30' : 'text-[#0D1B2A]/10'}`}>
                {step.number}
              </div>
              <div className={`font-display font-extrabold text-3xl mb-1 ${step.highlight ? 'text-white' : 'text-[#0D1B2A]'}`}>
                {step.title}
              </div>
              <div className="font-sans text-teal-500 text-xs font-semibold uppercase tracking-wider mb-4">{step.subtitle}</div>
              <p className={`font-sans text-sm leading-relaxed mb-6 flex-1 ${step.highlight ? 'text-white/60' : 'text-[#0D1B2A]/55'}`}>
                {step.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {step.tags.map(tag => (
                  <span key={tag} className={`text-xs font-sans px-3 py-1.5 rounded-full ${
                    step.highlight ? 'bg-white/10 text-white/70' : 'bg-[#0D1B2A]/6 text-[#0D1B2A]/55'
                  }`}>{tag}</span>
                ))}
              </div>
              {i < steps.length - 1 && (
                <div className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-teal-500 rounded-full items-center justify-center">
                  <ArrowRight size={14} className="text-[#0D1B2A]" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className={`text-center ${inView ? 'animate-fadeInUp delay-600' : 'opacity-0'}`}>
          <p className="font-sans text-[#0D1B2A]/50 text-base mb-5">Not sure where your child fits? Every journey starts with a free trial session.</p>
          <a href="#contact" className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-[#0D1B2A] font-display font-bold text-base px-8 py-4 rounded-full transition-all duration-200 hover:scale-105">
            Book Free Trial <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
