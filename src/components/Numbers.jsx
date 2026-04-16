import React, { useEffect, useRef } from 'react'

const stats = [
  { target: 1000000, suffix: '+', label: 'Modeles heberges\nsur le Hub', display: '1M+' },
  { target: 4.5, suffix: 'Mds$', label: 'Valorisation\nen 2023', display: '4.5Mds$' },
  { target: 50000, suffix: '+', label: 'Organisations\nutilisatrices', display: '50K+' },
  { target: 3, suffix: '', label: 'Fondateurs\nfrançais', display: '3' },
]

function CounterCard({ stat, index }) {
  const ref = useRef(null)
  const counted = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true
          el.textContent = stat.display
          obs.unobserve(el)
        }
      },
      { threshold: 0.5 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [stat.display])

  return (
    <div className={`number-card reveal`} style={{ transitionDelay: `${0.15 + index * 0.1}s` }}>
      <div className="number-val" ref={ref}>0</div>
      <div className="number-divider" />
      <div className="number-label" style={{ whiteSpace: 'pre-line' }}>{stat.label}</div>
    </div>
  )
}

export default function Numbers() {
  return (
    <section className="section section-numbers">
      <div className="section-inner">
        <div className="section-label reveal">En chiffres</div>
        <h2 className="section-heading reveal reveal-delay-1">
          L'echelle <span className="thin">parle d'elle-meme</span>
        </h2>
        <div className="numbers-grid">
          {stats.map((s, i) => (
            <CounterCard key={i} stat={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
