import { useState } from 'react'
import { COLORS, FONTS, IMAGES, TESTIMONIALS } from '../constants'
import SectionTag from '../components/SectionTag'
import ForexImage from '../components/ForexImage'

const AVATAR_COLORS = [
  { bg: COLORS.navy, text: COLORS.gold },
  { bg: COLORS.gold, text: COLORS.navy },
  { bg: COLORS.red, text: '#fff' },
  { bg: '#2980b9', text: '#fff' },
  { bg: '#27ae60', text: '#fff' },
  { bg: '#8e44ad', text: '#fff' },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)

  return (
    <section
      id="testimonials"
      style={{ padding: 'clamp(60px,10vw,120px) 20px', background: '#f8f9fc' }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 52 }}>
          <SectionTag center>Testimonials</SectionTag>
          <h2
            style={{
              fontFamily: FONTS.display,
              fontWeight: 800,
              fontSize: 'clamp(28px,4vw,52px)',
              color: COLORS.navy,
            }}
          >
            What Our{' '}
            <span style={{ color: COLORS.gold }}>Traders Say</span>
          </h2>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              marginTop: 12,
            }}
          >
            {[...Array(5)].map((_, i) => (
              <span key={i} style={{ color: COLORS.gold, fontSize: 20 }}>★</span>
            ))}
            <span style={{ color: '#888', fontSize: 14, marginLeft: 8, fontFamily: FONTS.body }}>
              Rated 5/5 by our community
            </span>
          </div>
        </div>

        {/* Top layout — featured + image side by side */}
        <div
          className="reveal"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 24,
            marginBottom: 28,
          }}
        >
          {/* Featured testimonial */}
          <div
            style={{
              background: COLORS.navy,
              borderRadius: 18,
              padding: 'clamp(28px,4vw,48px)',
              position: 'relative',
              overflow: 'hidden',
              minHeight: 260,
            }}
          >
            {/* Decorative quote mark */}
            <div
              style={{
                position: 'absolute',
                top: -10,
                right: 20,
                fontSize: 140,
                color: `rgba(201,168,76,0.12)`,
                fontFamily: FONTS.display,
                lineHeight: 1,
                pointerEvents: 'none',
                userSelect: 'none',
              }}
            >
              "
            </div>

            {/* Red accent line */}
            <div
              style={{
                width: 40,
                height: 3,
                background: COLORS.red,
                borderRadius: 2,
                marginBottom: 16,
              }}
            />

            <div
              style={{
                display: 'flex',
                gap: 3,
                marginBottom: 20,
              }}
            >
              {[...Array(TESTIMONIALS[active].rating)].map((_, i) => (
                <span key={i} style={{ color: COLORS.gold, fontSize: 18 }}>★</span>
              ))}
            </div>

            <p
              style={{
                fontFamily: FONTS.display,
                fontStyle: 'italic',
                fontSize: 'clamp(16px,2.2vw,21px)',
                color: '#fff',
                lineHeight: 1.65,
                marginBottom: 28,
                position: 'relative',
                zIndex: 1,
              }}
            >
              "{TESTIMONIALS[active].quote}"
            </p>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                position: 'relative',
                zIndex: 1,
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldLight})`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  color: COLORS.navy,
                  fontSize: 15,
                  fontFamily: FONTS.body,
                  flexShrink: 0,
                }}
              >
                {TESTIMONIALS[active].avatar}
              </div>
              <div>
                <div
                  style={{
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: 16,
                    fontFamily: FONTS.body,
                  }}
                >
                  {TESTIMONIALS[active].name}
                </div>
                <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: 13 }}>
                  {TESTIMONIALS[active].location}
                </div>
              </div>
              {/* Service badge */}
              <div
                style={{
                  marginLeft: 'auto',
                  background: `rgba(201,168,76,0.15)`,
                  border: `1px solid rgba(201,168,76,0.3)`,
                  color: COLORS.gold,
                  fontSize: 11,
                  fontWeight: 600,
                  padding: '4px 10px',
                  borderRadius: 4,
                  whiteSpace: 'nowrap',
                }}
              >
                {TESTIMONIALS[active].service}
              </div>
            </div>
          </div>

          {/* Side image with trust metrics */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <ForexImage
              src={IMAGES.mentorship}
              alt="Happy forex trader after profitable trades"
              height={200}
              overlay
              overlayContent={
                <div>
                  <div style={{ color: COLORS.red, fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>COMMUNITY</div>
                  <div style={{ color: '#fff', fontFamily: FONTS.display, fontSize: 18, fontWeight: 800 }}>
                    1,000+ Success Stories
                  </div>
                </div>
              }
            />

            {/* Trust metrics row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[
                { icon: '⭐', val: '5.0', label: 'Average Rating', color: COLORS.gold },
                { icon: '🔴', val: '100%', label: 'Recommend Us', color: COLORS.red },
              ].map((m, i) => (
                <div
                  key={i}
                  style={{
                    background: '#fff',
                    border: `1px solid ${i === 0 ? 'rgba(201,168,76,0.25)' : 'rgba(192,57,43,0.2)'}`,
                    borderRadius: 10,
                    padding: '14px 16px',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontSize: 22 }}>{m.icon}</div>
                  <div
                    style={{
                      fontFamily: FONTS.display,
                      fontWeight: 900,
                      fontSize: 26,
                      color: m.color,
                      lineHeight: 1,
                      marginTop: 4,
                    }}
                  >
                    {m.val}
                  </div>
                  <div style={{ fontSize: 11, color: '#888', marginTop: 4, fontWeight: 500 }}>
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Testimonial card grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
            gap: 16,
          }}
        >
          {TESTIMONIALS.map((t, i) => {
            const av = AVATAR_COLORS[i % AVATAR_COLORS.length]
            const isActive = active === i
            return (
              <div
                key={i}
                className="reveal card-hover"
                onClick={() => setActive(i)}
                style={{
                  background: '#fff',
                  border: `1.5px solid ${isActive ? COLORS.gold : '#eeeeee'}`,
                  borderRadius: 12,
                  padding: '22px 20px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: isActive ? `0 8px 28px rgba(201,168,76,0.18)` : '0 2px 8px rgba(0,0,0,0.04)',
                  transform: isActive ? 'translateY(-4px)' : 'none',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Active indicator */}
                {isActive && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 3,
                      background: `linear-gradient(90deg, ${COLORS.gold}, ${COLORS.goldLight})`,
                    }}
                  />
                )}

                {/* Stars */}
                <div style={{ display: 'flex', gap: 2, marginBottom: 10 }}>
                  {[...Array(t.rating)].map((_, j) => (
                    <span key={j} style={{ color: COLORS.gold, fontSize: 13 }}>★</span>
                  ))}
                </div>

                {/* Quote */}
                <p
                  style={{
                    fontSize: 13.5,
                    color: '#555',
                    lineHeight: 1.65,
                    marginBottom: 16,
                    fontStyle: 'italic',
                  }}
                >
                  "{t.quote.length > 110 ? t.quote.slice(0, 110) + '…' : t.quote}"
                </p>

                {/* Footer */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: '50%',
                        background: av.bg,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                        color: av.text,
                        fontSize: 12,
                        fontFamily: FONTS.body,
                        flexShrink: 0,
                      }}
                    >
                      {t.avatar}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14, color: COLORS.navy }}>
                        {t.name}
                      </div>
                      <div style={{ fontSize: 11.5, color: '#aaa' }}>{t.location}</div>
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      color: COLORS.red,
                      background: 'rgba(192,57,43,0.08)',
                      border: '1px solid rgba(192,57,43,0.18)',
                      borderRadius: 4,
                      padding: '3px 8px',
                      whiteSpace: 'nowrap',
                      letterSpacing: 0.3,
                    }}
                  >
                    {t.service}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA strip */}
        <div
          className="reveal"
          style={{
            marginTop: 48,
            background: `linear-gradient(135deg, ${COLORS.navy} 0%, #1a3a5c 100%)`,
            borderRadius: 14,
            padding: 'clamp(24px,4vw,40px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 20,
          }}
        >
          <div>
            <div
              style={{
                color: COLORS.red,
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: 2,
                textTransform: 'uppercase',
                marginBottom: 6,
              }}
            >
              🔥 Join Today
            </div>
            <h3
              style={{
                fontFamily: FONTS.display,
                fontWeight: 800,
                fontSize: 'clamp(20px,3vw,28px)',
                color: '#fff',
                margin: 0,
              }}
            >
              Become Our Next{' '}
              <span style={{ color: COLORS.gold }}>Success Story</span>
            </h3>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button
              className="btn-gold"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Start Your Journey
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
                color: '#fff',
                textDecoration: 'none',
                borderRadius: 4,
                padding: '13px 22px',
                fontWeight: 700,
                fontSize: 13,
                fontFamily: FONTS.body,
                letterSpacing: 0.5,
                textTransform: 'uppercase',
              }}
            >
              💬 WhatsApp Us
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}
