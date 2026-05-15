'use client'
import { useEffect, useRef, useState } from 'react'
import { Star, Quote } from 'lucide-react'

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

const testimonials = [
  {
    quote: "Sam combines great technical coaching knowledge with an excellent demeanour that puts the kids at ease. He has had a great impact on the development of players in my son's football team. He is very good at understanding how to combine fun with challenge, and knowing when to push up the difficulty level and when to dial it down. My son's ability, understanding of the game, and confidence have thrived under his tutelage.",
    name: 'Tom', role: 'Parent — Team Training Sessions & Home Ed PE', initials: 'T', color: 'bg-teal-500', featured: true,
  },
  {
    quote: "My daughter absolutely loves the Girls Go Pro sessions. She comes home buzzing every Saturday. Sam and his team have built her confidence beyond the pitch — she's a completely different player to when she started.",
    name: 'Claire M.', role: 'Parent — Girls Go Pro Programme', initials: 'C', color: 'bg-pink-400', featured: false,
  },
  {
    quote: "The holiday camps are brilliant. My son asked to go back the very next day. The variety of sports keeps them engaged all day and the coaches are genuinely passionate about what they do.",
    name: 'James R.', role: 'Parent — Holiday Sports Camps', initials: 'J', color: 'bg-amber-400', featured: false,
  },
  {
    quote: "We've tried a few football academies in the area and nothing comes close to CSC. Sam knows every child by name and genuinely invests in their development. Couldn't recommend it more.",
    name: 'Sarah K.', role: 'Parent — Saturday Academy', initials: 'S', color: 'bg-purple-400', featured: false,
  },
  {
    quote: "The Complete Keeper sessions have transformed my son's goalkeeping. He's more confident, his footwork has improved massively, and he loves the competitive environment with other keepers.",
    name: 'David L.', role: 'Parent — Goalkeeper Academy', initials: 'D', color: 'bg-green-500', featured: false,
  },
]

function StarRow() {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => <Star key={i} size={13} className="fill-teal-500 text-teal-500" />)}
    </div>
  )
}

export default function Testimonials() {
  const { ref, inView } = useInView()
  const featured = testimonials.find(t => t.featured)!
  const rest = testimonials.filter(t => !t.featured)

  return (
    <section id="testimonials" className="py-28 bg-white relative overflow-hidden" ref={ref}>
      <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5 relative z-10">

        <div className="text-center mb-16">
          <div className={`inline-flex items-center gap-2 mb-4 ${inView ? 'animate-fadeInUp' : 'opacity-0'}`}>
            <div className="w-8 h-px bg-teal-500" />
            <span className="font-sans text-teal-500 text-xs font-semibold uppercase tracking-widest">Testimonials</span>
            <div className="w-8 h-px bg-teal-500" />
          </div>
          <h2 className={`font-display font-extrabold text-[#0D1B2A] leading-tight mb-4 ${inView ? 'animate-fadeInUp delay-100' : 'opacity-0'}`}
            style={{ fontSize: 'clamp(30px,4.5vw,52px)' }}>
            What Parents Say
          </h2>
          <p className={`font-sans text-[#0D1B2A]/55 text-base max-w-md mx-auto ${inView ? 'animate-fadeInUp delay-200' : 'opacity-0'}`}>
            Don&apos;t take our word for it — here&apos;s what families across Runnymede and Surrey Heath have shared.
          </p>
        </div>

        {/* Featured */}
        <div className={`bg-[#0D1B2A] rounded-3xl p-10 md:p-14 mb-6 relative overflow-hidden ${inView ? 'animate-scaleIn delay-200' : 'opacity-0'}`}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-teal-500/8 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10">
            <Quote size={40} className="text-teal-500/30 mb-6" />
            <p className="font-sans text-white/80 leading-relaxed mb-8 max-w-3xl" style={{ fontSize: 'clamp(15px,1.8vw,19px)' }}>
              &ldquo;{featured.quote}&rdquo;
            </p>
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-full ${featured.color} flex items-center justify-center flex-shrink-0`}>
                <span className="font-display font-bold text-[#0D1B2A] text-lg">{featured.initials}</span>
              </div>
              <div>
                <div className="font-display font-semibold text-white text-base">{featured.name}</div>
                <div className="font-sans text-white/45 text-xs">{featured.role}</div>
              </div>
              <div className="ml-auto hidden sm:block"><StarRow /></div>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {rest.map((t, i) => (
            <div
              key={t.name}
              className={`bg-[#F7F8F6] border border-[#0D1B2A]/8 rounded-3xl p-7 flex flex-col hover-lift ${inView ? 'animate-fadeInUp' : 'opacity-0'}`}
              style={{ animationDelay: `${0.3 + i * 0.1}s` }}
            >
              <StarRow />
              <p className="font-sans text-[#0D1B2A]/65 text-sm leading-relaxed my-5 flex-1">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3 pt-4 border-t border-[#0D1B2A]/8">
                <div className={`w-9 h-9 rounded-full ${t.color} flex items-center justify-center flex-shrink-0`}>
                  <span className="font-display font-bold text-white text-sm">{t.initials}</span>
                </div>
                <div>
                  <div className="font-display font-semibold text-[#0D1B2A] text-sm">{t.name}</div>
                  <div className="font-sans text-[#0D1B2A]/40 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
