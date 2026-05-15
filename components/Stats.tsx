'use client'
import { useEffect, useRef, useState } from 'react'

function useInView() {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect() } }, { threshold: 0.2 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return { ref, inView }
}

function CountUp({ target, suffix = '', prefix = '' }: { target: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView()

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 1600
    const steps = 60
    const increment = target / steps
    const interval = duration / steps
    const timer = setInterval(() => {
      start += increment
      if (start >= target) { setCount(target); clearInterval(timer) }
      else { setCount(Math.floor(start)) }
    }, interval)
    return () => clearInterval(timer)
  }, [inView, target])

  return (
    <div ref={ref} className="font-bebas text-white leading-none" style={{ fontSize: 'clamp(48px,6vw,72px)' }}>
      {prefix}{count}{suffix}
    </div>
  )
}

const stats = [
  { target: 10, suffix: '+', label: 'Programmes available', desc: 'Something for every player at every stage' },
  { target: 4, suffix: '+', label: 'Venues across Surrey', desc: 'Convenient locations in Runnymede & Surrey Heath' },
  { target: 5, suffix: '★', label: 'Parent rating', desc: 'Consistently rated 5 stars by families' },
  { target: 100, suffix: '%', label: 'First session free', desc: 'No commitment — try before you commit' },
]

export default function Stats() {
  const { ref, inView } = useInView()

  return (
    <section className="bg-[#0D1B2A] py-20 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 grass-pattern opacity-30 pointer-events-none" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-teal-500/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map(({ target, suffix, label, desc }, i) => (
            <div
              key={label}
              className={`text-center ${inView ? 'animate-fadeInUp' : 'opacity-0'}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <CountUp target={target} suffix={suffix} />
              <div className="font-display font-semibold text-teal-400 text-sm uppercase tracking-wider mb-1 mt-1">{label}</div>
              <div className="font-sans text-white/35 text-xs leading-snug hidden md:block">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
