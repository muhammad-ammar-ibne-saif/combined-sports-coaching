'use client'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Clock, Users, Zap, Shield, Heart, Target, Star } from 'lucide-react'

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
  {
    id: 'saturday', title: 'Saturday Academy', subtitle: 'Weekly Football Development',
    time: 'Every Saturday · 9am–10am', ages: 'Ages 4–13',
    tags: ['U5–U7 focus', 'Virginia Water FC', 'Stars of the Session'],
    icon: Star, featured: false,
    iconBg: 'bg-teal-500/15', iconColor: 'text-teal-500',
    desc: 'Our flagship weekly programme. Players develop core football skills in a structured, fun environment — with match situations, skill drills, and our famous Stars of the Session recognition.',
  },
  {
    id: 'girls', title: 'Girls Go Pro', subtitle: 'Saturday Morning Elite Programme',
    time: 'Every Saturday · 10:30–11:30am', ages: 'Ages 9–13 · Royal Holloway TW20 9TR',
    tags: ['Girls only', 'Elite focus', 'First week free'],
    icon: Heart, featured: true,
    iconBg: 'bg-pink-100', iconColor: 'text-pink-500',
    desc: 'Designed for aspiring female players ready to elevate their game. Refines technical ability, builds tactical understanding, and ensures every session is packed with fun.',
  },
  {
    id: 'goalkeeper', title: 'The Complete Keeper', subtitle: 'Group Goalkeeper Sessions',
    time: 'Thursday Evenings · 7pm–8pm', ages: 'All abilities · AFC Royal Holloway',
    tags: ['Shot-stopping', 'Footwork', 'Distribution'],
    icon: Shield, featured: false,
    iconBg: 'bg-amber-100', iconColor: 'text-amber-600',
    desc: 'High-intensity group goalkeeper sessions focusing on reflexes, handling, footwork, distribution, and 1v1 situations. Build confidence and sharpen technique.',
  },
  {
    id: 'futsal', title: 'Futsal Fanatics', subtitle: 'Monday Evening Futsal',
    time: 'Monday Evenings', ages: 'All levels welcome',
    tags: ['Fast-paced', 'Quick skills', 'Brazil-inspired'],
    icon: Zap, featured: false,
    iconBg: 'bg-green-100', iconColor: 'text-green-600',
    desc: 'Fast pace, quick skills, nonstop action. High-energy futsal where players of all levels come to compete, improve, and have fun. Brazilian football flair brought to Surrey.',
  },
  {
    id: 'multi', title: 'Multi-Sports Coaching', subtitle: 'Combined Sports Experience',
    time: 'Flexible scheduling', ages: 'Ages 4–13',
    tags: ['Football', 'Dodgeball', 'Athletics'],
    icon: Target, featured: false,
    iconBg: 'bg-teal-500/15', iconColor: 'text-teal-500',
    desc: 'Not just football — our multi-sports sessions introduce children to a wide range of sports, building athleticism, coordination, and a lifelong love of physical activity.',
  },
  {
    id: 'homeed', title: 'Home Education PE', subtitle: 'Specialist Home Ed Sessions',
    time: 'Flexible · Weekday sessions', ages: 'Ages 4–13',
    tags: ['Bespoke PE', 'Small groups', 'Curriculum aligned'],
    icon: Users, featured: false,
    iconBg: 'bg-purple-100', iconColor: 'text-purple-600',
    desc: 'Tailored PE sessions for home-educated children. A structured, social physical education programme giving home ed families access to expert sports coaching.',
  },
]

export default function Programmes() {
  const { ref, inView } = useInView()

  return (
    <section id="programmes" className="py-28 bg-white relative overflow-hidden" ref={ref}>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5">

        {/* Header */}
        <div className="text-center mb-16">
          <div className={`inline-flex items-center gap-2 mb-4 ${inView ? 'animate-fadeInUp' : 'opacity-0'}`}>
            <div className="w-8 h-px bg-teal-500" />
            <span className="font-sans text-teal-500 text-xs font-semibold uppercase tracking-widest">What We Offer</span>
            <div className="w-8 h-px bg-teal-500" />
          </div>
          <h2 className={`font-display font-extrabold text-[#0D1B2A] leading-tight mb-4 ${inView ? 'animate-fadeInUp delay-100' : 'opacity-0'}`}
            style={{ fontSize: 'clamp(30px,4.5vw,52px)' }}>
            Every Player, Every Journey
          </h2>
          <p className={`font-sans text-[#0D1B2A]/55 text-base max-w-xl mx-auto ${inView ? 'animate-fadeInUp delay-200' : 'opacity-0'}`}>
            From first steps on the pitch to elite development — we have a programme built for exactly where your child is right now.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programmes.map((prog, i) => {
            const Icon = prog.icon
            return (
              <div
                key={prog.id}
                className={`relative bg-[#F7F8F6] border border-[#0D1B2A]/8 rounded-3xl p-7 flex flex-col hover-lift cursor-default ${
                  prog.featured ? 'ring-2 ring-pink-400 bg-white' : ''
                } ${inView ? 'animate-fadeInUp' : 'opacity-0'}`}
                style={{ animationDelay: `${0.08 + i * 0.07}s` }}
              >
                {prog.featured && (
                  <div className="absolute -top-3 left-6">
                    <span className="bg-pink-400 text-white font-display font-semibold text-xs uppercase tracking-wider px-4 py-1.5 rounded-full">
                      Girls Elite Programme
                    </span>
                  </div>
                )}
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-5 ${prog.iconBg}`}>
                  <Icon size={20} className={prog.iconColor} />
                </div>
                <div className="font-sans text-[#0D1B2A]/40 text-xs uppercase tracking-widest mb-1">{prog.subtitle}</div>
                <h3 className="font-display font-bold text-[#0D1B2A] text-xl mb-3">{prog.title}</h3>
                <p className="font-sans text-[#0D1B2A]/55 text-sm leading-relaxed mb-5 flex-1">{prog.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {prog.tags.map(tag => (
                    <span key={tag} className="bg-[#0D1B2A]/6 text-[#0D1B2A]/60 font-sans text-xs px-2.5 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
                <div className="flex flex-col gap-1.5 pt-4 border-t border-[#0D1B2A]/8">
                  <div className="flex items-center gap-2 text-[#0D1B2A]/45 text-xs">
                    <Clock size={12} className="text-teal-500 flex-shrink-0" />{prog.time}
                  </div>
                  <div className="flex items-center gap-2 text-[#0D1B2A]/45 text-xs">
                    <Users size={12} className="text-teal-500 flex-shrink-0" />{prog.ages}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* CTA strip */}
        <div className={`mt-12 bg-[#0D1B2A] rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden ${inView ? 'animate-fadeInUp delay-600' : 'opacity-0'}`}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10">
            <div className="font-display font-bold text-white text-2xl mb-1">Not sure which programme is right?</div>
            <div className="font-sans text-white/55 text-sm">Drop Sam a message — he&apos;ll point you in the perfect direction.</div>
          </div>
          <a href="#contact" className="relative z-10 flex items-center gap-3 bg-teal-500 hover:bg-teal-600 text-[#0D1B2A] font-display font-bold text-sm px-7 py-4 rounded-full transition-all duration-200 hover:scale-105 flex-shrink-0">
            Get in Touch <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  )
}
