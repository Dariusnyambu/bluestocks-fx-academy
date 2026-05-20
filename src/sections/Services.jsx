import { useState } from 'react'
import {
  COLORS, FONTS, IMAGES,
  SERVICE_TABS, SIGNAL_TIERS, SIGNAL_FEATURES,
  PSYCH_TOPICS, COURSES, COPY_TRADING_FEATURES,
} from '../constants'
import SectionTag from '../components/SectionTag'
import ForexImage from '../components/ForexImage'

/* ── VIP Signals ── */
function VipSignals() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 40 }}>
      {/* Left */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <div style={{ width: 50, height: 50, borderRadius: 10, background: `rgba(201,168,76,0.15)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26 }}>⚡</div>
          <div>
            <h3 style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: 26, color: COLORS.navy, margin: 0 }}>VIP Signals</h3>
            <div style={{ color: COLORS.gold, fontSize: 13, fontWeight: 600 }}>Professional Trading Alerts</div>
          </div>
        </div>

        <ForexImage src={IMAGES.signals} alt="VIP trading signals on phone" height={220} style={{ marginBottom: 20, borderRadius: 12 }} />
        <ForexImage src={IMAGES.candlesticks} alt="Candlestick chart analysis" height={140} style={{ marginBottom: 20, borderRadius: 12 }} />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {SIGNAL_FEATURES.map((f, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, color: '#333' }}>
              <span style={{ color: COLORS.gold, fontWeight: 700, flexShrink: 0 }}>✓</span>
              <span>{f}</span>
            </div>
          ))}
        </div>

        {/* Red urgency callout */}
        <div style={{ marginTop: 20, background: `rgba(192,57,43,0.07)`, border: `1px solid rgba(192,57,43,0.2)`, borderLeft: `4px solid ${COLORS.red}`, borderRadius: 6, padding: '12px 16px' }}>
          <p style={{ margin: 0, fontSize: 13, color: COLORS.red, fontWeight: 600 }}>
            🔥 Limited VIP spots available — join now before prices increase!
          </p>
        </div>
      </div>

      {/* Right — pricing */}
      <div>
        <h4 style={{ fontFamily: FONTS.display, fontSize: 22, color: COLORS.navy, marginBottom: 6, fontWeight: 700 }}>Choose Your Plan</h4>
        <p style={{ color: '#888', fontSize: 13, marginBottom: 20 }}>All plans include full access to our private signal group</p>

        {/* Currency pair images strip */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          {[
            { src: IMAGES.gold, label: 'XAU/USD' },
            { src: IMAGES.eurUsd, label: 'EUR/USD' },
            { src: IMAGES.indices, label: 'BOOM 500' },
          ].map((item, i) => (
            <div key={i} style={{ flex: 1, borderRadius: 8, overflow: 'hidden', position: 'relative', height: 60 }}>
              <img src={item.src} alt={item.label} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.55) saturate(0.8)' }} />
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: COLORS.gold, fontSize: 10, fontWeight: 700 }}>{item.label}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {SIGNAL_TIERS.map((t, i) => (
            <div
              key={i}
              className="card-hover"
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                background: t.highlight ? COLORS.navy : '#fff',
                border: `1.5px solid ${t.highlight ? COLORS.navy : '#eee'}`,
                borderRadius: 10, padding: '14px 20px',
                transform: t.highlight ? 'scale(1.02)' : 'none',
                boxShadow: t.highlight ? '0 8px 28px rgba(11,30,62,0.2)' : 'none',
              }}
            >
              <div>
                <div style={{ fontWeight: 600, fontSize: 15, color: t.highlight ? '#fff' : COLORS.navy }}>{t.period}</div>
                {t.badge && <div style={{ fontSize: 11, color: COLORS.gold, fontWeight: 700, letterSpacing: 1 }}>{t.badge}</div>}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <span style={{ fontFamily: FONTS.display, fontWeight: 900, fontSize: 28, color: t.highlight ? COLORS.gold : COLORS.navy }}>{t.price}</span>
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  style={{ background: t.highlight ? COLORS.gold : `rgba(201,168,76,0.12)`, border: 'none', borderRadius: 6, padding: '8px 14px', cursor: 'pointer', color: t.highlight ? COLORS.navy : COLORS.gold, fontWeight: 700, fontSize: 13, fontFamily: FONTS.body, transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.opacity = '0.85' }}
                  onMouseLeave={e => { e.currentTarget.style.opacity = '1' }}
                >
                  Subscribe
                </button>
              </div>
            </div>
          ))}
        </div>

        <p style={{ marginTop: 16, fontSize: 13, color: '#999', textAlign: 'center' }}>
          📞 <a href="tel:+254701192606" style={{ color: COLORS.gold, fontWeight: 600, textDecoration: 'none' }}>+254 701 192 606</a>
        </p>
      </div>
    </div>
  )
}

/* ── Copy Trading ── */
function CopyTrading() {
  return (
    <div style={{ maxWidth: 760, margin: '0 auto' }}>
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e8e8e8', overflow: 'hidden', boxShadow: '0 8px 40px rgba(0,0,0,0.08)' }}>
        {/* Header image */}
        <div style={{ position: 'relative', height: 220 }}>
          <ForexImage src={IMAGES.phoneTrade} alt="Copy trading on mobile app" height={220} style={{ borderRadius: 0 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(41,128,185,0.9) 0%, rgba(41,128,185,0.5) 100%)', display: 'flex', alignItems: 'center', padding: 36 }}>
            <div>
              <div style={{ fontSize: 40, marginBottom: 8 }}>🔁</div>
              <h3 style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: 32, color: '#fff', margin: 0 }}>Copy Trading</h3>
              <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 15, margin: '6px 0 0' }}>Let our experts trade for you automatically</p>
            </div>
          </div>
        </div>

        <div style={{ padding: 'clamp(24px,4vw,44px)' }}>
          {/* Min deposit highlight */}
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 28, padding: '16px 22px', background: '#ebf5fb', borderRadius: 10, border: '1px solid #aed6f1' }}>
            <span style={{ fontSize: 26 }}>💰</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 18, color: COLORS.navy }}>Minimum Deposit: <span style={{ color: COLORS.red }}>$300</span></div>
              <div style={{ color: '#666', fontSize: 13, marginTop: 2 }}>Start copying professional trade executions today</div>
            </div>
          </div>

          {/* Second image */}
          <ForexImage src={IMAGES.profit} alt="Trading profit growth chart" height={150} style={{ marginBottom: 24, borderRadius: 10 }} />

          {/* Features */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 0 }}>
            {COPY_TRADING_FEATURES.map((f, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 0', borderBottom: '1px solid #f5f5f5' }}>
                <span style={{ color: '#2980b9', fontWeight: 700, fontSize: 15 }}>✓</span>
                <span style={{ fontSize: 14, color: '#333' }}>{f}</span>
              </div>
            ))}
          </div>

          <button className="btn-gold" style={{ marginTop: 28, width: '100%', justifyContent: 'center', fontSize: 15 }}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            Start Copy Trading →
          </button>
        </div>
      </div>
    </div>
  )
}

/* ── Account Management ── */
function AccountManagement() {
  return (
    <div style={{ maxWidth: 760, margin: '0 auto' }}>
      <div style={{ background: `linear-gradient(145deg, ${COLORS.navy} 0%, #1a3a5c 100%)`, borderRadius: 20, overflow: 'hidden', boxShadow: `0 20px 60px rgba(11,30,62,0.35)` }}>
        {/* Top image */}
        <div style={{ position: 'relative', height: 200 }}>
          <ForexImage src={IMAGES.wallStreet} alt="Wall Street financial market" height={200} style={{ borderRadius: 0 }} imgStyle={{ filter: 'brightness(0.45) saturate(0.7)' }} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 8 }}>
            <span style={{ fontSize: 48 }}>💼</span>
            <h3 style={{ fontFamily: FONTS.display, fontWeight: 900, fontSize: 34, color: '#fff', margin: 0 }}>Account Management</h3>
            <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>Professional fund management service</div>
          </div>
        </div>

        <div style={{ padding: 'clamp(24px,4vw,44px)' }}>
          {/* Min account badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(201,168,76,0.12)', border: `1px solid rgba(201,168,76,0.3)`, borderRadius: 10, padding: '14px 20px', marginBottom: 24 }}>
            <span style={{ color: COLORS.gold, fontSize: 22 }}>💰</span>
            <span style={{ color: COLORS.gold, fontWeight: 700, fontSize: 16 }}>We work with <span style={{ color: '#fff' }}>$1,000+</span> accounts</span>
          </div>

          {/* Daily profit target */}
          <div style={{ background: `linear-gradient(135deg, rgba(201,168,76,0.15), rgba(201,168,76,0.08))`, border: `2px solid ${COLORS.gold}`, borderRadius: 14, padding: 'clamp(20px,4vw,32px)', marginBottom: 24, textAlign: 'center' }}>
            <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 6 }}>Daily Profit Target</div>
            <div style={{ fontFamily: FONTS.display, fontWeight: 900, fontSize: 'clamp(44px,8vw,64px)', color: COLORS.gold, lineHeight: 1 }}>2–10%</div>
            <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: 13, marginTop: 6 }}>Consistent daily returns on managed capital</div>
          </div>

          {/* Second chart image */}
          <ForexImage
            src={IMAGES.analysis}
            alt="Market analysis charts"
            height={140}
            style={{ marginBottom: 24, borderRadius: 10 }}
            imgStyle={{ filter: 'brightness(0.5) saturate(0.7)' }}
          />

          {/* Feature list */}
          {[
            '📊 Professional fund management',
            '🛡️ Risk-controlled trading strategies',
            '📋 Transparent performance reporting',
            '💸 Regular profit withdrawals available',
            '📞 Dedicated account manager assigned',
          ].map((f, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
              <span style={{ fontSize: 15 }}>{f.split(' ')[0]}</span>
              <span style={{ color: 'rgba(255,255,255,0.82)', fontSize: 14 }}>{f.slice(f.indexOf(' ') + 1)}</span>
            </div>
          ))}

          <div style={{ display: 'flex', gap: 12, marginTop: 28, flexWrap: 'wrap' }}>
            <button className="btn-gold" style={{ flex: 1, justifyContent: 'center' }}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Get Started →
            </button>
            <a href="https://wa.me/254701192606" target="_blank" rel="noreferrer"
              style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, background: '#25D366', color: '#fff', textDecoration: 'none', borderRadius: 4, padding: '14px', fontWeight: 700, fontSize: 14, fontFamily: FONTS.body }}>
              💬 WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Psychology Coaching ── */
function Psychology() {
  return (
    <div>
      {/* Hero image */}
      <div style={{ position: 'relative', marginBottom: 36, borderRadius: 14, overflow: 'hidden' }}>
        <ForexImage src={IMAGES.mindset} alt="Trading psychology and mindset coaching" height={220} />
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to right, rgba(142,68,173,0.85) 0%, transparent 60%)`, display: 'flex', alignItems: 'center', padding: 36 }}>
          <div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)', letterSpacing: 2, fontWeight: 700, textTransform: 'uppercase', marginBottom: 6 }}>The Missing Piece</div>
            <h3 style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: 28, color: '#fff', margin: 0, maxWidth: 400 }}>
              Trading Psychology Coaching
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14, marginTop: 8 }}>Master the mental game — the key differentiator between profitable and struggling traders</p>
          </div>
        </div>
      </div>

      {/* Red callout */}
      <div style={{ background: 'rgba(192,57,43,0.07)', border: '1px solid rgba(192,57,43,0.2)', borderLeft: `4px solid ${COLORS.red}`, borderRadius: 6, padding: '12px 18px', marginBottom: 28 }}>
        <p style={{ margin: 0, fontSize: 14, color: COLORS.red, fontWeight: 600 }}>
          ⚠️ 90% of traders fail not because of strategy — but because of poor psychology. We fix that.
        </p>
      </div>

      {/* Topic grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 14, marginBottom: 32 }}>
        {PSYCH_TOPICS.map((p, i) => (
          <div
            key={i}
            className="card-hover"
            style={{ background: '#fff', border: '1px solid #f0f0f0', borderRadius: 10, padding: '20px 16px', textAlign: 'center', cursor: 'default' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#8e44ad'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(142,68,173,0.12)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#f0f0f0'; e.currentTarget.style.boxShadow = '' }}
          >
            <div style={{ fontSize: 28, marginBottom: 8 }}>{p.icon}</div>
            <div style={{ fontWeight: 600, color: COLORS.navy, fontSize: 13, lineHeight: 1.3 }}>{p.t}</div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center' }}>
        <button className="btn-gold"
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
          🧠 Book a Psychology Session
        </button>
      </div>
    </div>
  )
}

/* ── Forex Courses ── */
function ForexCourses() {
  return (
    <div>
      {/* Top image banner */}
      <div style={{ position: 'relative', marginBottom: 36, borderRadius: 14, overflow: 'hidden' }}>
        <ForexImage src={IMAGES.course} alt="Online forex education course" height={180} />
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to right, ${COLORS.navy}DD 0%, transparent 65%)`, display: 'flex', alignItems: 'center', padding: 36 }}>
          <div>
            <SectionTag variant="red">Forex Education</SectionTag>
            <h3 style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: 26, color: '#fff', margin: 0 }}>
              Learn. Trade. <span style={{ color: COLORS.gold }}>Profit.</span>
            </h3>
          </div>
        </div>
      </div>

      {/* Course cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20, marginBottom: 28 }}>
        {COURSES.map((c, i) => (
          <div
            key={i}
            className="card-hover"
            style={{
              background: c.highlight ? COLORS.navy : '#fff',
              border: `2px solid ${c.highlight ? COLORS.gold : '#eee'}`,
              borderRadius: 14,
              overflow: 'hidden',
              boxShadow: c.highlight ? `0 16px 48px rgba(11,30,62,0.25)` : '0 2px 12px rgba(0,0,0,0.05)',
              transform: c.highlight ? 'scale(1.02)' : 'none',
              position: 'relative',
            }}
          >
            {c.badge && (
              <div style={{ background: COLORS.red, color: '#fff', fontSize: 11, fontWeight: 700, padding: '5px 14px', letterSpacing: 1, textAlign: 'center' }}>
                {c.badge}
              </div>
            )}

            {/* Course image */}
            <div style={{ height: 110, overflow: 'hidden' }}>
              <img
                src={[IMAGES.tradingLaptop, IMAGES.analysis, IMAGES.candlesticks, IMAGES.mentorship][i]}
                alt={c.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', filter: c.highlight ? 'brightness(0.4) saturate(0.6)' : 'brightness(0.7) saturate(0.8)' }}
              />
            </div>

            <div style={{ padding: '20px 20px 22px' }}>
              {/* Level dots */}
              <div style={{ display: 'flex', gap: 4, marginBottom: 10 }}>
                {[1,2,3,4].map(n => (
                  <div key={n} style={{ width: 8, height: 8, borderRadius: '50%', background: n <= c.level ? c.color : (c.highlight ? 'rgba(255,255,255,0.2)' : '#ddd') }} />
                ))}
              </div>

              <h4 style={{ fontFamily: FONTS.display, fontWeight: 700, fontSize: 18, color: c.highlight ? '#fff' : COLORS.navy, margin: '0 0 8px', lineHeight: 1.3 }}>
                {c.name}
              </h4>
              <p style={{ fontSize: 13, color: c.highlight ? 'rgba(255,255,255,0.65)' : '#777', lineHeight: 1.6, marginBottom: 16 }}>
                {c.desc}
              </p>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 16 }}>
                <span style={{ fontFamily: FONTS.display, fontWeight: 900, fontSize: 34, color: COLORS.gold }}>{c.price}</span>
                {c.note && <span style={{ fontSize: 13, color: c.highlight ? 'rgba(255,255,255,0.55)' : '#aaa', fontWeight: 400 }}>{c.note}</span>}
              </div>

              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                style={{ width: '100%', background: c.highlight ? COLORS.gold : `${c.color}15`, border: `1.5px solid ${c.highlight ? COLORS.gold : c.color}`, borderRadius: 8, padding: '11px', cursor: 'pointer', color: c.highlight ? COLORS.navy : c.color, fontWeight: 700, fontSize: 14, fontFamily: FONTS.body, transition: 'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.opacity = '0.85' }}
                onMouseLeave={e => { e.currentTarget.style.opacity = '1' }}
              >
                Enroll Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Bundle deal */}
      <div style={{ background: `linear-gradient(135deg, ${COLORS.gold}, #f0d080, ${COLORS.gold})`, backgroundSize: '200% 200%', animation: 'gradientShift 4s ease infinite', borderRadius: 14, padding: 'clamp(24px,4vw,36px)', textAlign: 'center', boxShadow: `0 12px 40px rgba(201,168,76,0.35)` }}>
        <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: 2, color: COLORS.navy, opacity: 0.7, marginBottom: 6, textTransform: 'uppercase' }}>🔥 Unbeatable Bundle</div>
        <h3 style={{ fontFamily: FONTS.display, fontWeight: 900, fontSize: 'clamp(24px,4vw,36px)', color: COLORS.navy, margin: '0 0 4px' }}>All 4 Courses + VIP Signals</h3>
        <div style={{ fontFamily: FONTS.display, fontWeight: 900, fontSize: 'clamp(40px,6vw,60px)', color: COLORS.navy, margin: '8px 0' }}>$250</div>
        <p style={{ color: 'rgba(11,30,62,0.65)', marginBottom: 20, fontSize: 15 }}>Save over $370 — the complete forex education package</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            style={{ background: COLORS.navy, color: COLORS.gold, border: 'none', borderRadius: 8, padding: '14px 36px', fontSize: 16, fontWeight: 700, fontFamily: FONTS.body, cursor: 'pointer', transition: 'all 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.opacity = '0.88' }}
            onMouseLeave={e => { e.currentTarget.style.opacity = '1' }}
          >
            Claim Bundle Deal
          </button>
          <a href="tel:+254701192606"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(11,30,62,0.1)', color: COLORS.navy, textDecoration: 'none', borderRadius: 8, padding: '14px 28px', fontWeight: 700, fontSize: 15, fontFamily: FONTS.body, border: '1.5px solid rgba(11,30,62,0.3)' }}>
            📞 +254 701 192 606
          </a>
        </div>
      </div>
    </div>
  )
}

/* ── Main Services Section ── */
export default function Services() {
  const [activeTab, setActiveTab] = useState(0)

  const panels = [VipSignals, CopyTrading, AccountManagement, Psychology, ForexCourses]
  const Panel = panels[activeTab]

  return (
    <section id="services" style={{ padding: 'clamp(60px,10vw,120px) 20px', background: '#f8f9fc' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 52 }}>
          <SectionTag center>Our Services</SectionTag>
          <h2 style={{ fontFamily: FONTS.display, fontWeight: 800, fontSize: 'clamp(28px,4vw,52px)', color: COLORS.navy }}>
            Premium Trading <span style={{ color: COLORS.gold }}>Solutions</span>
          </h2>
          <p style={{ color: '#666', fontSize: 16, maxWidth: 540, margin: '14px auto 0', lineHeight: 1.7 }}>
            Comprehensive forex services designed to accelerate your journey to consistent profitability
          </p>
        </div>

        {/* Tab switcher */}
        <div className="reveal" style={{ display: 'flex', gap: 8, marginBottom: 44, overflowX: 'auto', paddingBottom: 4, justifyContent: 'center', flexWrap: 'wrap' }}>
          {SERVICE_TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 7,
                padding: '10px 18px', borderRadius: 6,
                border: `1.5px solid ${activeTab === tab.id ? tab.color : '#e0e0e0'}`,
                background: activeTab === tab.id ? `${tab.color}14` : '#fff',
                color: activeTab === tab.id ? tab.color : '#666',
                fontFamily: FONTS.body, fontWeight: 600, fontSize: 14,
                cursor: 'pointer', transition: 'all 0.25s', whiteSpace: 'nowrap',
              }}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Active panel */}
        <div className="reveal">
          <Panel />
        </div>
      </div>
    </section>
  )
}
