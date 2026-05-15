'use client'

const items = [
  'Football Coaching','✦','Holiday Camps','✦','Girls Go Pro','✦',
  'Goalkeeper Academy','✦','Futsal Fanatics','✦','Multi-Sports','✦',
  'Home Ed PE','✦','Ages 4–13','✦','Free Trial Session','✦','Runnymede & Surrey Heath','✦',
]

export default function MarqueeStrip() {
  const doubled = [...items, ...items]
  return (
    <div className="relative bg-teal-500 py-4 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className={`inline-block font-display font-semibold uppercase tracking-widest text-sm mx-5 ${
            item === '✦' ? 'text-[#0D1B2A]/40' : 'text-[#0D1B2A]'
          }`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
