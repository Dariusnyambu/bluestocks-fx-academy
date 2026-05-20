import { COLORS, FONTS, IMAGES, STATS } from '../constants'
import SectionTag from '../components/SectionTag'
import Counter from '../components/Counter'
import ForexImage from '../components/ForexImage'

export default function About() {
  return (
    <section id="about" style={{ padding: 'clamp(60px,10vw,120px) 20px', background: '#ffffff' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 'clamp(40px,6vw,80px)',
            alignItems: 'center',
          }}
        >
          {/* ── Left: Text ── */}
          <div className="reveal">
            <SectionTag variant="gold">About Bluestocks</SectionTag>
            <h2
              style={{
                fontFamily: FONTS.display,
                fontWeight: 800,
                fontSize: 'clamp(28px,4vw,50px)',
                color: COLORS.navy,
                lineHeight: 1.15,
                marginBottom: 8,
              }}
            >
              Built for Traders,{' '}
              <span style={{ color: COLORS.gold }}>By Traders</span>
            </h2>
            <div className="gold-divider" />

            <p style={{ fontSize: 16, color: '#555', lineHeight: 1.85, marginBottom: 16 }}>
              <span style={{ color: COLORS.red, fontWeight: 700 }}>Bluestocks FX Academy</span> helps
              traders grow through professional forex education, premium trading signals,
              mentorship, copy trading, and psychology coaching.
            </p>
            <p style={{ fontSize: 16, color: '#555', lineHeight: 1.85, marginBottom: 32 }}>
              Our mission is to help traders become{' '}
              <strong style={{ color: COLORS.navy }}>disciplined, profitable, and consistent</strong>{' '}
              in the financial markets — from complete beginners all the way to advanced traders
              managing significant capital.
            </p>

            {/* Red highlight box */}
            <div
              style={{
                background: `rgba(192,57,43,0.06)`,
                border: `1px solid rgba(192,57,43,0.2)`,
                borderLeft: `4px solid ${COLORS.red}`,
                borderRadius: 6,
                padding: '14px 20px',
                marginBottom: 36,
              }}
            >
              <p style={{ fontSize: 14, color: COLORS.red, fontWeight: 600, lineHeight: 1.6, margin: 0 }}>
                🔥 We have mentored <strong>1,000+ traders</strong> across Africa and beyond —
                helping them achieve consistent profits and financial freedom through disciplined trading.
              </p>
            </div>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button
                className="btn-gold"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Join The Academy
              </button>
              <button
                className="btn-red"
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Services
              </button>
            </div>
          </div>

          {/* ── Right: Images + Stats ── */}
          <div className="reveal reveal-delay-2">
            {/* Main trading image */}
            <div style={{ position: 'relative', marginBottom: 20 }}>
              <ForexImage
                src={IMAGES.about}
                alt="Professional forex trading team"
                height={260}
                overlay
                overlayContent={
                  <div>
                    <div style={{ color: COLORS.gold, fontWeight: 700, fontSize: 12, letterSpacing: 1, textTransform: 'uppercase' }}>
                      Professional Team
                    </div>
                    <div style={{ color: '#fff', fontFamily: FONTS.display, fontSize: 20, fontWeight: 800 }}>
                      Expert Forex Mentors
                    </div>
                  </div>
                }
              />
              {/* Floating badge */}
              <div
                style={{
                  position: 'absolute',
                  top: -16,
                  right: -16,
                  background: COLORS.red,
                  color: '#fff',
                  borderRadius: 8,
                  padding: '10px 16px',
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: 0.5,
                  boxShadow: '0 4px 16px rgba(192,57,43,0.4)',
                  fontFamily: FONTS.body,
                }}
              >
                🏆 #1 FX Academy
              </div>
            </div>

            {/* Stats grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {STATS.map((s, i) => (
                <div
                  key={i}
                  className="card-hover"
                  style={{
                    background: i % 2 === 0 ? COLORS.navy : `rgba(201,168,76,0.08)`,
                    border: `1px solid ${i % 2 === 0 ? 'transparent' : 'rgba(201,168,76,0.25)'}`,
                    borderRadius: 10,
                    padding: '22px 18px',
                    textAlign: 'center',
                    cursor: 'default',
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONTS.display,
                      fontWeight: 900,
                      fontSize: 'clamp(28px,4vw,40px)',
                      color: i % 2 === 0 ? COLORS.gold : COLORS.navy,
                      lineHeight: 1,
                    }}
                  >
                    <Counter target={s.val} suffix={s.suffix} />
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: i % 2 === 0 ? 'rgba(255,255,255,0.65)' : '#666',
                      marginTop: 6,
                      fontWeight: 500,
                      letterSpacing: 0.3,
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Second forex image */}
            <div style={{ marginTop: 12 }}>
              <ForexImage
                src={IMAGES.dashboard}
                alt="Multi-screen forex trading dashboard"
                height={140}
                overlay
                overlayContent={
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 24 }}>📈</span>
                    <div>
                      <div style={{ color: COLORS.gold, fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>DAILY SIGNALS</div>
                      <div style={{ color: '#fff', fontSize: 15, fontWeight: 700 }}>Forex & Indices Coverage</div>
                    </div>
                  </div>
                }
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
