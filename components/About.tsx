'use client'
import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, Award, Users, Heart } from 'lucide-react'

function useInView() {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect() } }, { threshold: 0.1 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return { ref, inView }
}

const values = [
  { icon: Award, title: 'UEFA Qualified Coaching', desc: 'Every session planned and delivered to UEFA-standard, ensuring the highest quality development for every player.' },
  { icon: Users, title: 'Inclusive for All Abilities', desc: 'From beginners finding their feet to elite players pushing limits — every child is welcomed, seen, and developed.' },
  { icon: Heart, title: 'Fun is Non-Negotiable', desc: "We believe the best learning happens when kids are smiling. Sessions balance challenge with genuine, infectious fun." },
]

const achievements = [
  'UEFA & FA qualified coaches','DBS checked across all staff',
  'Multiple programme pathways','Girls-specific elite programme',
  'Dedicated goalkeeper academy','Free first session on all programmes',
]

export default function About() {
  const { ref, inView } = useInView()

  return (
    <section id="about" className="py-28 bg-[#F7F8F6] relative overflow-hidden" ref={ref}>
      <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5">

        <div className={`inline-flex items-center gap-2 mb-4 ${inView ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <div className="w-8 h-px bg-teal-500" />
          <span className="font-sans text-teal-500 text-xs font-semibold uppercase tracking-widest">About CSC</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <h2 className={`font-display font-extrabold text-[#0D1B2A] leading-tight mb-6 ${inView ? 'animate-fadeInUp delay-100' : 'opacity-0'}`}
              style={{ fontSize: 'clamp(32px,4.5vw,52px)' }}>
              More Than Just Coaching — It&apos;s a Community
            </h2>
            <p className={`font-sans text-[#0D1B2A]/60 text-base leading-relaxed mb-5 ${inView ? 'animate-fadeInUp delay-200' : 'opacity-0'}`}>
              Combined Sports Coaching was built on a simple belief: every child deserves access to brilliant, passionate coaching that develops them not just as players, but as people.
            </p>
            <p className={`font-sans text-[#0D1B2A]/60 text-base leading-relaxed mb-10 ${inView ? 'animate-fadeInUp delay-300' : 'opacity-0'}`}>
              Founded by <strong className="text-[#0D1B2A] font-semibold">Sam Coles</strong>, CSC has grown into one of Runnymede &amp; Surrey Heath&apos;s most trusted sports coaching organisations — offering everything from Saturday academies and holiday camps to specialist goalkeeper training and a dedicated girls elite programme.
            </p>
            <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3 ${inView ? 'animate-fadeInUp delay-400' : 'opacity-0'}`}>
              {achievements.map(item => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={16} className="text-teal-500 flex-shrink-0" />
                  <span className="font-sans text-[#0D1B2A]/70 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="flex flex-col gap-5">
            {/* Founder card */}
            <div className={`bg-[#0D1B2A] rounded-3xl p-8 relative overflow-hidden ${inView ? 'animate-slideInRight delay-200' : 'opacity-0'}`}>
              <div className="absolute top-0 right-0 w-48 h-48 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center gap-5 mb-6">
                  <div className="w-16 h-16 rounded-full bg-teal-500 flex items-center justify-center flex-shrink-0">
                    <span className="font-display font-extrabold text-[#0D1B2A] text-2xl">S</span>
                  </div>
                  <div>
                    <div className="font-display font-bold text-white text-xl">Sam Coles</div>
                    <div className="font-sans text-white/50 text-sm">Founder &amp; Head Coach</div>
                  </div>
                </div>
                <blockquote className="font-sans text-white/75 text-base leading-relaxed italic border-l-2 border-teal-500 pl-4">
                  &ldquo;I started CSC because I wanted to create something different — a place where every child feels genuinely coached, challenged, and celebrated. Sport changed my life, and I want it to change theirs.&rdquo;
                </blockquote>
              </div>
            </div>

            {/* Values */}
            {values.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className={`bg-white border border-[#0D1B2A]/8 rounded-2xl p-6 flex gap-4 hover-lift ${inView ? 'animate-fadeInUp' : 'opacity-0'}`}
                style={{ animationDelay: `${0.3 + i * 0.1}s` }}
              >
                <div className="w-10 h-10 rounded-xl bg-teal-500/15 flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-teal-500" />
                </div>
                <div>
                  <div className="font-display font-semibold text-[#0D1B2A] text-base mb-1">{title}</div>
                  <div className="font-sans text-[#0D1B2A]/55 text-sm leading-relaxed">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
