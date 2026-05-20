import { COLORS, FONTS, NAV_LINKS } from '../constants'

const QUICK_LINKS = NAV_LINKS

const SERVICE_LINKS = [
  { label: 'VIP Signals', id: 'services' },
  { label: 'Copy Trading', id: 'services' },
  { label: 'Account Management', id: 'services' },
  { label: 'Psychology Coaching', id: 'services' },
  { label: 'Forex Courses', id: 'services' },
]

const SOCIALS = [
  { icon: '📘', label: 'Facebook', href: 'https://facebook.com' },
  { icon: '📸', label: 'Instagram', href: 'https://instagram.com' },
  { icon: '🐦', label: 'Twitter / X', href: 'https://twitter.com' },
  { icon: '▶️', label: 'YouTube', href: 'https://youtube.com' },
  { icon: '✈️', label: 'Telegram', href: 'https://telegram.org' },
  { icon: '💬', label: 'WhatsApp', href: 'https://wa.me/254701192606' },
]

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
  return (
    <footer style={{ background: COLORS.dark, paddingTop: 'clamp(56px,8vw,88px)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 20px' }}>

        {/* ── Top grid ── */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 'clamp(32px,4vw,56px)',
            paddingBottom: 'clamp(40px,6vw,64px)',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          {/* Brand column */}
          <div style={{ gridColumn: 'span 1' }}>
            {/* Logo */}
            <button
              onClick={() => scrollTo('home')}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: 0,
                marginBottom: 18,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  background: `linear-gradient(135deg, ${COLORS.gold}, #f0d080)`,
                  borderRadius: 6,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <span style={{ fontFamily: FONTS.display, fontWeight: 900, color: COLORS.navy, fontSize: 20 }}>B</span>
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontFamily: FONTS.display, fontWeight: 800, color: '#fff', fontSize: 16, lineHeight: 1.1 }}>BLUESTOCKS</div>
                <div style={{ fontSize: 9, color: COLORS.gold, letterSpacing: 3, fontWeight: 700 }}>FX ACADEMY</div>
              </div>
            </button>

            <p
              style={{
                color: 'rgba(255,255,255,0.45)',
                fontSize: 13.5,
                lineHeight: 1.8,
                marginBottom: 20,
                maxWidth: 280,
              }}
            >
              Empowering traders with professional forex education, premium signals, and world-class mentorship.
              <span style={{ color: COLORS.red, fontWeight: 600 }}> We turn beginners into consistent traders.</span>
            </p>

            {/* Social icons */}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
              {SOCIALS.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  title={s.label}
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 8,
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 15,
                    textDecoration: 'none',
                    transition: 'all 0.25s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = COLORS.gold
                    e.currentTarget.style.background = `rgba(201,168,76,0.12)`
                    e.currentTarget.style.transform = 'translateY(-2px)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
                    e.currentTarget.style.transform = ''
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>

            {/* Phone */}
            <a
              href="tel:+254701192606"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                color: COLORS.gold,
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: 15,
                fontFamily: FONTS.body,
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.opacity = '0.8' }}
              onMouseLeave={e => { e.currentTarget.style.opacity = '1' }}
            >
              📞 +254 701 192 606
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              style={{
                color: COLORS.gold,
                fontWeight: 700,
                fontSize: 12,
                letterSpacing: 2,
                textTransform: 'uppercase',
                marginBottom: 20,
                fontFamily: FONTS.body,
              }}
            >
              Quick Links
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {QUICK_LINKS.map(link => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'rgba(255,255,255,0.5)',
                    fontFamily: FONTS.body,
                    fontSize: 14,
                    cursor: 'pointer',
                    textAlign: 'left',
                    padding: '2px 0',
                    transition: 'color 0.2s, padding-left 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = COLORS.gold
                    e.currentTarget.style.paddingLeft = '6px'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.5)'
                    e.currentTarget.style.paddingLeft = '0'
                  }}
                >
                  <span style={{ color: COLORS.gold, fontSize: 10 }}>›</span>
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4
              style={{
                color: COLORS.red,
                fontWeight: 700,
                fontSize: 12,
                letterSpacing: 2,
                textTransform: 'uppercase',
                marginBottom: 20,
                fontFamily: FONTS.body,
              }}
            >
              Our Services
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {SERVICE_LINKS.map((s, i) => (
                <button
                  key={i}
                  onClick={() => scrollTo(s.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'rgba(255,255,255,0.5)',
                    fontFamily: FONTS.body,
                    fontSize: 14,
                    cursor: 'pointer',
                    textAlign: 'left',
                    padding: '2px 0',
                    transition: 'color 0.2s, padding-left 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = COLORS.red
                    e.currentTarget.style.paddingLeft = '6px'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.5)'
                    e.currentTarget.style.paddingLeft = '0'
                  }}
                >
                  <span style={{ color: COLORS.red, fontSize: 10 }}>›</span>
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Pricing / CTA column */}
          <div>
            <h4
              style={{
                color: COLORS.gold,
                fontWeight: 700,
                fontSize: 12,
                letterSpacing: 2,
                textTransform: 'uppercase',
                marginBottom: 20,
                fontFamily: FONTS.body,
              }}
            >
              Get Started
            </h4>

            {/* Mini pricing cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
              {[
                { label: 'VIP Signals', price: 'From $30', color: COLORS.gold },
                { label: 'Copy Trading', price: '$300 min', color: '#2980b9' },
                { label: 'Acct. Management', price: '$1,000 min', color: '#27ae60' },
                { label: 'All Courses Bundle', price: '$250', color: COLORS.red },
              ].map((p, i) => (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '8px 12px',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: 6,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                  onClick={() => scrollTo('services')}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = p.color
                    e.currentTarget.style.background = `${p.color}12`
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                  }}
                >
                  <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: 13 }}>{p.label}</span>
                  <span style={{ color: p.color, fontWeight: 700, fontSize: 13 }}>{p.price}</span>
                </div>
              ))}
            </div>

            <button
              className="btn-gold"
              style={{ width: '100%', justifyContent: 'center', fontSize: 13, padding: '12px' }}
              onClick={() => scrollTo('contact')}
            >
              Book Consultation
            </button>
          </div>
        </div>

        {/* ── Risk Disclaimer ── */}
        <div
          style={{
            padding: '20px 0',
            borderBottom: '1px solid rgba(255,255,255,0.05)',
          }}
        >
          <p
            style={{
              color: 'rgba(255,255,255,0.25)',
              fontSize: 11.5,
              lineHeight: 1.7,
              textAlign: 'center',
              maxWidth: 860,
              margin: '0 auto',
            }}
          >
            <span style={{ color: COLORS.red, fontWeight: 600 }}>⚠ Risk Disclaimer:</span>{' '}
            Trading forex and financial instruments involves significant risk and is not suitable for all investors.
            Past performance does not guarantee future results. Only trade with capital you can afford to lose.
            Bluestocks FX Academy provides educational content and signals — not financial advice.
          </p>
        </div>

        {/* ── Bottom bar ── */}
        <div
          style={{
            padding: 'clamp(16px,3vw,24px) 0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 13 }}>
            © {new Date().getFullYear()}{' '}
            <span style={{ color: COLORS.gold, fontWeight: 600 }}>Bluestocks FX Academy</span>.
            All rights reserved.
          </div>

          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: 13 }}>Made with</span>
            <span style={{ color: COLORS.red }}>♥</span>
            <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: 13 }}>for traders across Africa</span>
          </div>

          <div style={{ display: 'flex', gap: 20 }}>
            {['Privacy Policy', 'Terms of Service'].map((t, i) => (
              <button
                key={i}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'rgba(255,255,255,0.3)',
                  fontFamily: FONTS.body,
                  fontSize: 12,
                  cursor: 'pointer',
                  transition: 'color 0.2s',
                  padding: 0,
                }}
                onMouseEnter={e => { e.currentTarget.style.color = COLORS.gold }}
                onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.3)' }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

      </div>
    </footer>
  )
}
