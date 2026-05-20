import { COLORS, FONTS, IMAGES } from '../constants'
import SectionTag from '../components/SectionTag'
import ForexImage from '../components/ForexImage'

const BADGES = [
  { icon: '📊', text: 'Premium Signals' },
  { icon: '🎓', text: 'Professional Mentorship' },
  { icon: '📈', text: 'Daily Market Analysis' },
  { icon: '🛡️', text: 'Risk Management' },
]

// SVG candlestick chart background
function CandlestickBG() {
  const candles = [
    { x: 4, o: 55, c: 70, h: 78, l: 48 },
    { x: 9, o: 70, c: 62, h: 75, l: 57 },
    { x: 14, o: 62, c: 80, h: 86, l: 58 },
    { x: 19, o: 80, c: 73, h: 84, l: 69 },
    { x: 24, o: 73, c: 90, h: 96, l: 70 },
    { x: 29, o: 90, c: 84, h: 94, l: 80 },
    { x: 34, o: 84, c: 100, h: 107, l: 81 },
    { x: 39, o: 100, c: 93, h: 104, l: 88 },
    { x: 44, o: 93, c: 114, h: 120, l: 89 },
    { x: 49, o: 114, c: 107, h: 118, l: 103 },
    { x: 54, o: 107, c: 127, h: 134, l: 103 },
    { x: 59, o: 127, c: 119, h: 131, l: 114 },
    { x: 64, o: 119, c: 137, h: 143, l: 115 },
    { x: 69, o: 137, c: 130, h: 141, l: 126 },
    { x: 74, o: 130, c: 150, h: 157, l: 126 },
    { x: 79, o: 150, c: 142, h: 154, l: 138 },
    { x: 84, o: 142, c: 162, h: 169, l: 139 },
    { x: 89, o: 162, c: 155, h: 166, l: 151 },
    { x: 94, o: 155, c: 176, h: 183, l: 151 },
  ]
  const sy = (v) => 230 - (v - 40) * (170 / 160)
  return (
    <svg
      viewBox="0 0 100 230"
      preserveAspectRatio="none"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.13 }}
    >
      {candles.map((c, i) => {
        const up = c.c > c.o
        const top = Math.min(sy(c.o), sy(c.c))
        const ht = Math.max(Math.abs(sy(c.o) - sy(c.c)), 0.6)
        const color = up ? '#27ae60' : '#C0392B'
        return (
          <g key={i}>
            <line x1={c.x} y1={sy(c.h)} x2={c.x} y2={sy(c.l)} stroke={color} strokeWidth="0.35" />
            <rect x={c.x - 1.6} y={top} width={3.2} height={ht} fill={color} rx="0.2" />
          </g>
        )
      })}
      <polyline
        points={candles.map(c => `${c.x},${sy(c.c)}`).join(' ')}
        fill="none"
        stroke={COLORS.gold}
        strokeWidth="0.55"
        opacity="0.75"
      />
    </svg>
  )
}

export default function Hero() {
  const scrollToServices = () =>
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        background: `linear-gradient(150deg, ${COLORS.navy} 0%, #122848 55%, #0a1628 100%)`,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      <CandlestickBG />

      {/* Grid overlay */}
      <div className="grid-bg" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />

      {/* Glowing orbs */}
      <div
        className="animate-float"
        style={{
          position: 'absolute',
          top: '18%',
          right: '8%',
          width: 320,
          height: 320,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(201,168,76,0.14) 0%, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />
      <div
        className="animate-float-reverse"
        style={{
          position: 'absolute',
          bottom: '20%',
          left: '4%',
          width: 240,
          height: 240,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(192,57,43,0.12) 0%, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Floating forex image — desktop only */}
      <div
        className="animate-float"
        style={{
          position: 'absolute',
          top: '22%',
          right: '4%',
          width: 'clamp(180px, 22vw, 320px)',
          opacity: 0.22,
          pointerEvents: 'none',
          borderRadius: 16,
          overflow: 'hidden',
        }}
      >
        <img
          src={IMAGES.candlesticks}
          alt="Forex charts"
          style={{ width: '100%', display: 'block', filter: 'saturate(0.6) brightness(0.85)' }}
        />
      </div>

      {/* Main content */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: 1200,
          margin: '0 auto',
          padding: 'clamp(130px, 18vh, 200px) 20px 80px',
          width: '100%',
        }}
      >
        {/* Tag */}
        <div style={{ animation: 'fadeSlideUp 0.7s ease both', animationDelay: '0s' }}>
          <SectionTag>
            <span
              className="animate-pulse-gold"
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: COLORS.gold,
                display: 'inline-block',
                marginRight: 4,
              }}
            />
            LIVE MARKETS OPEN
          </SectionTag>
        </div>

        {/* Heading */}
        <h1
          style={{
            fontFamily: FONTS.display,
            fontWeight: 900,
            fontSize: 'clamp(36px, 7vw, 84px)',
            color: COLORS.white,
            lineHeight: 1.08,
            maxWidth: 720,
            marginBottom: 24,
            animation: 'fadeSlideUp 0.8s 0.1s ease both',
          }}
        >
          Master Forex Trading
          <br />
          <span
            style={{
              background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldLight}, ${COLORS.gold})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            With Confidence
          </span>
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontSize: 'clamp(15px, 2.2vw, 18px)',
            color: 'rgba(255,255,255,0.72)',
            maxWidth: 560,
            lineHeight: 1.75,
            marginBottom: 40,
            fontWeight: 300,
            animation: 'fadeSlideUp 0.8s 0.2s ease both',
          }}
        >
          Signals, mentorship, psychology coaching, and account management designed
          for{' '}
          <span style={{ color: COLORS.gold, fontWeight: 600 }}>serious traders</span>{' '}
          who want consistent profitability in the financial markets.
        </p>

        {/* Buttons */}
        <div
          className="hero-btns"
          style={{
            display: 'flex',
            gap: 14,
            flexWrap: 'wrap',
            marginBottom: 60,
            animation: 'fadeSlideUp 0.8s 0.3s ease both',
          }}
        >
          <button className="btn-gold" onClick={scrollToServices}>
            ⚡ Join VIP Signals
          </button>
          <button className="btn-outline" onClick={scrollToServices}>
            📚 Start Learning
          </button>
          <a
            href="https://wa.me/254701192606"
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: '#25D366',
              color: COLORS.white,
              textDecoration: 'none',
              borderRadius: 4,
              padding: '13px 24px',
              fontWeight: 700,
              fontSize: 14,
              fontFamily: FONTS.body,
              letterSpacing: 0.5,
              textTransform: 'uppercase',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(37,211,102,0.4)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = ''
              e.currentTarget.style.boxShadow = ''
            }}
          >
            💬 WhatsApp Us
          </a>
        </div>

        {/* Trust badges */}
        <div
          style={{
            display: 'flex',
            gap: 10,
            flexWrap: 'wrap',
            animation: 'fadeSlideUp 0.8s 0.45s ease both',
          }}
        >
          {BADGES.map((b, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(201,168,76,0.2)',
                borderRadius: 6,
                padding: '9px 16px',
                backdropFilter: 'blur(8px)',
              }}
            >
              <span style={{ fontSize: 15 }}>{b.icon}</span>
              <span
                style={{
                  fontSize: 13,
                  color: 'rgba(255,255,255,0.85)',
                  fontWeight: 500,
                  fontFamily: FONTS.body,
                }}
              >
                {b.text}
              </span>
            </div>
          ))}
        </div>

        {/* Mini live chart images strip */}
        <div
          style={{
            display: 'flex',
            gap: 12,
            marginTop: 48,
            animation: 'fadeSlideUp 0.8s 0.55s ease both',
          }}
        >
          {[
            {
              src: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=400&q=80&fit=crop',
              fallback: 'https://images.unsplash.com/photo-1607863680198-23d4b2565df0?w=400&q=80&fit=crop',
              label: 'XAU/USD', chg: '+0.45%',
            },
            {
              src: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?w=400&q=80&fit=crop',
              fallback: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&q=80&fit=crop',
              label: 'EUR/USD', chg: '+0.12%',
            },
            {
              src: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=400&q=80&fit=crop',
              fallback: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&q=80&fit=crop',
              label: 'BOOM 500', chg: '+1.20%',
            },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                flex: '0 0 clamp(90px, 20vw, 160px)',
                borderRadius: 10,
                overflow: 'hidden',
                border: '1px solid rgba(201,168,76,0.2)',
                position: 'relative',
                background: `linear-gradient(135deg, #0B1E3E, #122848)`,
              }}
            >
              <img
                src={item.src}
                alt={item.label}
                onError={e => {
                  if (e.currentTarget.src !== item.fallback) {
                    e.currentTarget.src = item.fallback
                  } else {
                    e.currentTarget.style.display = 'none'
                  }
                }}
                style={{ width: '100%', height: 80, objectFit: 'cover', display: 'block', filter: 'brightness(0.55) saturate(0.75)' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 3,
                  background: 'rgba(0,0,0,0.15)',
                }}
              >
                <span style={{ color: COLORS.gold, fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>{item.label}</span>
                <span style={{ color: '#27ae60', fontSize: 12, fontWeight: 800 }}>▲ {item.chg}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade to white */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 100,
          background: `linear-gradient(transparent, ${COLORS.white})`,
          pointerEvents: 'none',
        }}
      />
    </section>
  )
}
