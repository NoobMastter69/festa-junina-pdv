import { useRef, useState, useEffect } from 'react'

const COLORS = ['#C0392B', '#2980B9', '#27AE60', '#F5A623', '#8E44AD', '#E67E22', '#16A085', '#E74C3C']
const FLAG_SLOT = 36 // px que cada bandeira ocupa (30 flag + ~6 de folga)
const MAX_FLAGS = 20

function Flag({ color, delay, alt, speed }) {
  const W = 30, H = 42, MID = 15, NOTCH_Y = 24
  return (
    <div style={{
      display: 'inline-block',
      transformOrigin: 'top center',
      animationName: alt ? 'swingAlt' : 'swing',
      animationDuration: `${speed}s`,
      animationTimingFunction: 'ease-in-out',
      animationIterationCount: 'infinite',
      animationDelay: `${delay}s`,
      flexShrink: 0,
    }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <polygon points={`0,0 ${W},0 ${W},${H} ${MID},${NOTCH_Y} 0,${H}`} fill={color} />
        <rect x="0" y="0" width={W} height="5" fill="rgba(0,0,0,0.25)" />
        <rect x="0" y="0" width={W} height="1.5" fill="rgba(255,255,255,0.2)" />
        <circle cx={W - 5} cy="4" r="2.2" fill="white" opacity="0.7" />
        <circle cx={W - 5} cy="4" r="1.2" fill="rgba(0,0,0,0.15)" />
      </svg>
    </div>
  )
}

export default function Bandeirinhas() {
  const containerRef = useRef(null)
  const [count, setCount] = useState(10)

  useEffect(() => {
    const update = () => {
      if (!containerRef.current) return
      const w = containerRef.current.offsetWidth
      setCount(Math.min(MAX_FLAGS, Math.max(4, Math.floor(w / FLAG_SLOT))))
    }
    update()
    const ro = new ResizeObserver(update)
    if (containerRef.current) ro.observe(containerRef.current)
    return () => ro.disconnect()
  }, [])

  const flags = Array.from({ length: count }, (_, i) => ({
    color: COLORS[i % COLORS.length],
    delay: parseFloat(((i * 0.2) % 2.2).toFixed(2)),
    alt:   i % 3 === 1,
    speed: [2.0, 2.6, 3.0, 2.3][i % 4],
  }))

  return (
    <div ref={containerRef} className="w-full select-none" style={{ position: 'relative' }}>
      {/* Barra dourada — mesmo container, sempre alinhada */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '5px',
        background: 'linear-gradient(90deg, #7a4f0d, #D4A017, #f0c040, #D4A017, #7a4f0d)',
        borderRadius: '3px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.5)',
        zIndex: 1,
      }} />
      {/* Bandeiras distribuídas igualmente na mesma largura da barra */}
      <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '4px' }}>
        {flags.map((f, i) => <Flag key={i} {...f} />)}
      </div>
    </div>
  )
}
