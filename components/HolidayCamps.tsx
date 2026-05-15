'use client'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Zap, Users, Trophy, Sun } from 'lucide-react'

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

const campSports = [
  { icon: '⚽', name: 'Football', desc: 'UEFA-qualified coaches deliver engaging drills and mini-tournaments all day, every day.' },
  { icon: '🏐', name: 'Dodgeball', desc: 'Thrilling dodgeball games and competitive tournaments — controlled chaos at its finest.' },
  { icon: '🚩', name: 'Capture The Flag', desc: 'Speed, agility and quickness. Use your footballing brain to outwit the opposition team.' },
  { icon: '🏃', name: 'Athletics', desc: 'Multiple tagging games, individual races, and team events. Who will be crowned star of the day?' },
]

const highlights = [
  { icon: Sun, text: 'School holiday programmes' },
  { icon: Trophy, text: 'Competitions & prizes daily' },
  { icon: Users, text: 'Small group ratios' },
  { icon: Zap, text: 'High-energy, action-packed' },
]

export default function HolidayCamps() {
  const { ref, inView } = useInView()

  return (
    <section id="camps" className="py-28 bg-[#0D1B2A] relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 grass-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 relative z-10">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 items-end mb-16">
          <div>
            <div className={`inline-flex items-center gap-2 mb-4 ${inView ? 'animate-fadeInUp' : 'opacity-0'}`}>
              <div className="w-8 h-px bg-teal-500" />
              <span className="font-sans text-teal-400 text-xs font-semibold uppercase tracking-widest">Holiday Camps</span>
            </div>
            <h2 className={`font-display font-extrabold text-white leading-tight ${inView ? 'animate-fadeInUp delay-100' : 'opacity-0'}`}
              style={{ fontSize: 'clamp(34px,5vw,58px)' }}>
              Every Day at Camp is an Event
            </h2>
          </div>
          <div>
            <p className={`font-sans text-white/55 text-base leading-relaxed mb-6 ${inView ? 'animate-fadeInUp delay-200' : 'opacity-0'}`}>
              School holidays don&apos;t have to be screen time. Our Football &amp; Multi-Sports Holiday Camps are packed with skills, competitions, new friendships, and moments your child will talk about long after camp ends.
            </p>
            <div className={`grid grid-cols-2 gap-3 ${inView ? 'animate-fadeInUp delay-300' : 'opacity-0'}`}>
              {highlights.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-white/60 text-sm">
                  <Icon size={14} className="text-teal-400 flex-shrink-0" />{text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sports grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {campSports.map((sport, i) => (
            <div
              key={sport.name}
              className={`bg-white/5 border border-white/10 rounded-3xl p-7 hover-lift ${inView ? 'animate-scaleIn' : 'opacity-0'}`}
              style={{ animationDelay: `${0.18 + i * 0.08}s` }}
            >
              <div className="text-4xl mb-4">{sport.icon}</div>
              <div className="font-display font-bold text-white text-lg mb-2">{sport.name}</div>
              <div className="font-sans text-white/45 text-sm leading-relaxed">{sport.desc}</div>
            </div>
          ))}
        </div>

        {/* Info card */}
        <div className={`bg-teal-500 rounded-3xl p-10 grid md:grid-cols-3 gap-8 items-center ${inView ? 'animate-fadeInUp delay-500' : 'opacity-0'}`}>
          <div className="md:col-span-2">
            <div className="font-bebas text-[#0D1B2A] leading-tight mb-3" style={{ fontSize: 'clamp(28px,4vw,46px)' }}>
              FOOTBALL &amp; MULTI-SPORTS CAMPS
            </div>
            <div className="font-sans text-[#0D1B2A]/75 text-base leading-relaxed">
              Running throughout school holidays including Easter, Summer, and Christmas. Technical development, matches, competitions, and prizes — all in a supportive environment where making new friends is guaranteed.
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="bg-[#0D1B2A]/15 rounded-2xl px-6 py-4 text-center">
              <div className="font-display font-bold text-[#0D1B2A] text-3xl">ALL</div>
              <div className="font-sans text-[#0D1B2A]/70 text-xs uppercase tracking-wide">Ages &amp; abilities</div>
            </div>
            <a href="#contact" className="flex items-center justify-center gap-2 bg-[#0D1B2A] hover:bg-[#1A2B3C] text-white font-display font-bold text-sm px-6 py-4 rounded-2xl transition-all duration-200 hover:scale-105">
              Book a Camp <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
