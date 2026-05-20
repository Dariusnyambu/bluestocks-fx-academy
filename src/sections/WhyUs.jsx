import { COLORS, FONTS, IMAGES, WHY_FEATURES } from '../constants'
import SectionTag from '../components/SectionTag'
import ForexImage from '../components/ForexImage'

export default function WhyUs() {
  return (
    <section id="why-us" style={{ padding: 'clamp(60px,10vw,120px) 20px', background: '#fff' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* Top grid — text + image */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'clamp(32px,6vw,80px)',
            alignItems: 'center',
            marginBottom: 'clamp(48px,6vw,80px)',
          }}
        >
          <div className="reveal">
            <SectionTag variant="red">Why Choose Us</SectionTag>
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
              The Bluestocks{' '}
              <span style={{ color: COLORS.gold }}>Advantage</span>
            </h2>
            <div className="red-divider" />
            <p style={{ color: '#555', fontSize: 16, lineHeight: 1.85, marginBottom: 20 }}>
              We don't just teach you how to trade — we build you into a{' '}
              <span style={{ color: COLORS.red, fontWeight: 600 }}>confident, disciplined, and profitable</span>{' '}
              trader through our holistic approach to forex education and mentorship.
            </p>
            <p style={{ color: '#555', fontSize: 16, lineHeight: 1.85, marginBottom: 32 }}>
              Our track record speaks for itself:{' '}
              <strong style={{ color: COLORS.navy }}>1,000+ traders</strong> mentored across
              Africa, with consistent results month after month.
            </p>

            {/* Red stat highlight */}
            <div
              style={{
                display: 'flex',
                gap: 16,
                flexWrap: 'wrap',
                marginBottom: 32,
              }}
            >
              {[
                { val: '95%', label: 'Signal Accuracy', color: COLORS.gold },
                { val: '$300', label: 'Min Copy Trade', color: COLORS.red },
                { val: '10%', label: 'Daily Target', color: COLORS.gold },
              ].map((s, i) => (
                <div
                  key={i}
                  style={{
                    flex: '1 1 80px',
                    background: i % 2 !== 0 ? 'rgba(192,57,43,0.06)' : 'rgba(201,168,76,0.08)',
                    border: `1px solid ${i % 2 !== 0 ? 'rgba(192,57,43,0.2)' : 'rgba(201,168,76,0.25)'}`,
                    borderRadius: 10,
                    padding: '14px 16px',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONTS.display,
                      fontWeight: 900,
                      fontSize: 28,
                      color: s.color,
                      lineHeight: 1,
                    }}
                  >
                    {s.val}
                  </div>
                  <div style={{ fontSize: 12, color: '#777', marginTop: 4, fontWeight: 500 }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button
                className="btn-gold"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get Started Today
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
                  transition: 'all 0.3s',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(37,211,102,0.35)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '' }}
              >
                💬 WhatsApp
              </a>
            </div>
          </div>

          {/* Right — stacked images */}
          <div className="reveal reveal-delay-2">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div style={{ gridColumn: '1 / -1' }}>
                <ForexImage
                  src={IMAGES.mentorship}
                  alt="Professional forex mentorship session"
                  height={220}
                  overlay
                  overlayContent={
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontSize: 22 }}>🎓</span>
                      <div>
                        <div style={{ color: COLORS.gold, fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>MENTORSHIP</div>
                        <div style={{ color: '#fff', fontSize: 15, fontWeight: 700 }}>1-on-1 Expert Coaching</div>
                      </div>
                    </div>
                  }
                />
              </div>
              <ForexImage
                src={IMAGES.analysis}
                alt="Market analysis and charting"
                height={140}
                overlay
                overlayContent={
                  <div>
                    <div style={{ color: COLORS.red, fontSize: 11, fontWeight: 700 }}>ANALYSIS</div>
                    <div style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>Daily Reports</div>
                  </div>
                }
              />
              <ForexImage
                src={IMAGES.profit}
                alt="Profit growth and consistency"
                height={140}
                overlay
                overlayContent={
                  <div>
                    <div style={{ color: COLORS.gold, fontSize: 11, fontWeight: 700 }}>RESULTS</div>
                    <div style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>Consistent Profit</div>
                  </div>
                }
              />
            </div>
          </div>
        </div>

        {/* Feature cards grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: 22,
          }}
        >
          {WHY_FEATURES.map((f, i) => (
            <div
              key={i}
              className="reveal card-hover"
              style={{
                display: 'flex',
                gap: 18,
                padding: '24px 22px',
                background: '#fff',
                border: `1px solid #eeeeee`,
                borderRadius: 12,
                cursor: 'default',
                animationDelay: `${i * 0.08}s`,
              }}
              onMouseEnter={e => {
                const accent = f.accent === 'red' ? COLORS.red : COLORS.gold
                e.currentTarget.style.borderColor = accent
                e.currentTarget.style.boxShadow = `0 8px 28px ${f.accent === 'red' ? 'rgba(192,57,43,0.12)' : 'rgba(201,168,76,0.14)'}`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = '#eeeeee'
                e.currentTarget.style.boxShadow = ''
              }}
            >
              {/* Icon box */}
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 12,
                  background: f.accent === 'red'
                    ? 'rgba(192,57,43,0.1)'
                    : 'rgba(201,168,76,0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 24,
                  flexShrink: 0,
                }}
              >
                {f.icon}
              </div>

              <div>
                <h4
                  style={{
                    fontWeight: 700,
                    fontSize: 16,
                    color: COLORS.navy,
                    marginBottom: 6,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  {f.title}
                  {/* Coloured dot accent */}
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      background: f.accent === 'red' ? COLORS.red : COLORS.gold,
                      display: 'inline-block',
                      flexShrink: 0,
                    }}
                  />
                </h4>
                <p style={{ fontSize: 13.5, color: '#666', lineHeight: 1.7, margin: 0 }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom image banner */}
        <div className="reveal" style={{ marginTop: 48, position: 'relative', borderRadius: 16, overflow: 'hidden' }}>
          <ForexImage
            src={IMAGES.dashboard}
            alt="Multi-screen professional trading setup"
            height={180}
            imgStyle={{ filter: 'brightness(0.45) saturate(0.7)' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: 'clamp(20px,4vw,48px)',
              flexWrap: 'wrap',
              gap: 20,
            }}
          >
            <div>
              <div
                style={{
                  color: COLORS.gold,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: 2,
                  textTransform: 'uppercase',
                  marginBottom: 6,
                }}
              >
                Ready to Start?
              </div>
              <h3
                style={{
                  fontFamily: FONTS.display,
                  fontWeight: 800,
                  fontSize: 'clamp(20px,3vw,30px)',
                  color: '#fff',
                  margin: 0,
                }}
              >
                Join 1,000+ Profitable Traders Today
              </h3>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button
                className="btn-gold"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Enroll Now
              </button>
              <button
                className="btn-red"
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Services
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
