import { useState, useEffect } from 'react'
import { NAV_LINKS, COLORS, FONTS } from '../constants'

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      // Track active section
      NAV_LINKS.forEach(link => {
        const el = document.getElementById(link.id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(link.id)
          }
        }
      })
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (id) => {
    scrollTo(id)
    setMobileOpen(false)
  }

  return (
    <>
      <style>{`
        .nav-link-btn {
          background: none;
          border: none;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          padding: 4px 0;
          transition: color 0.2s ease;
          position: relative;
        }
        .nav-link-btn::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          right: 0;
          height: 1.5px;
          background: #C9A84C;
          transform: scaleX(0);
          transition: transform 0.25s ease;
        }
        .nav-link-btn:hover::after,
        .nav-link-btn.active::after { transform: scaleX(1); }
        .nav-link-btn:hover { color: #C9A84C !important; }
        .nav-link-btn.active { color: #C9A84C !important; }

        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
        @media (min-width: 901px) {
          .mobile-nav { display: none !important; }
        }
      `}</style>

      <nav
        style={{
          position: 'fixed',
          top: 16,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: '0 16px',
        }}
      >
        {/* Desktop navbar */}
        <div
          style={{
            maxWidth: 1200,
            margin: '0 auto',
            background: scrolled
              ? 'rgba(11,30,62,0.97)'
              : 'rgba(11,30,62,0.82)',
            backdropFilter: 'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
            border: `1px solid rgba(201,168,76,${scrolled ? 0.3 : 0.15})`,
            borderRadius: 8,
            padding: '0 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: 62,
            transition: 'all 0.4s ease',
            boxShadow: scrolled ? '0 8px 32px rgba(0,0,0,0.3)' : 'none',
          }}
        >
          {/* Logo */}
          <button
            onClick={() => handleNav('home')}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: 0,
            }}
          >
            <div
              style={{
                width: 38,
                height: 38,
                background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.goldLight})`,
                borderRadius: 5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.display,
                  fontWeight: 900,
                  color: COLORS.navy,
                  fontSize: 18,
                }}
              >
                B
              </span>
            </div>
            <div style={{ textAlign: 'left' }}>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontWeight: 800,
                  color: COLORS.white,
                  fontSize: 15,
                  lineHeight: 1.1,
                }}
              >
                BLUESTOCKS
              </div>
              <div
                style={{
                  fontSize: 9,
                  color: COLORS.gold,
                  letterSpacing: 2.5,
                  fontWeight: 700,
                  lineHeight: 1,
                }}
              >
                FX ACADEMY
              </div>
            </div>
          </button>

          {/* Desktop links */}
          <div
            className="desktop-nav"
            style={{ display: 'flex', gap: 28, alignItems: 'center' }}
          >
            {NAV_LINKS.map(link => (
              <button
                key={link.id}
                className={`nav-link-btn ${activeSection === link.id ? 'active' : ''}`}
                onClick={() => handleNav(link.id)}
                style={{
                  color:
                    activeSection === link.id
                      ? COLORS.gold
                      : 'rgba(255,255,255,0.8)',
                }}
              >
                {link.label}
              </button>
            ))}
            <button
              className="btn-gold"
              style={{ padding: '10px 20px', fontSize: 13 }}
              onClick={() => handleNav('contact')}
            >
              Get Started
            </button>
          </div>

          {/* Hamburger */}
          <button
            className="hamburger-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              display: 'none',
              background: 'none',
              border: `1.5px solid rgba(201,168,76,0.4)`,
              borderRadius: 6,
              cursor: 'pointer',
              color: COLORS.gold,
              fontSize: 20,
              width: 40,
              height: 40,
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div
            className="mobile-nav"
            style={{
              maxWidth: 1200,
              margin: '6px auto 0',
              background: 'rgba(11,30,62,0.99)',
              backdropFilter: 'blur(18px)',
              border: `1px solid rgba(201,168,76,0.2)`,
              borderRadius: 8,
              padding: '12px 20px 20px',
              animation: 'fadeSlideUp 0.3s ease both',
            }}
          >
            {NAV_LINKS.map(link => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                  background: 'none',
                  border: 'none',
                  color:
                    activeSection === link.id
                      ? COLORS.gold
                      : 'rgba(255,255,255,0.8)',
                  fontFamily: FONTS.body,
                  fontSize: 16,
                  fontWeight: 500,
                  cursor: 'pointer',
                  padding: '13px 0',
                  textAlign: 'left',
                  borderBottom: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                {link.label}
                <span style={{ color: COLORS.gold, fontSize: 12 }}>→</span>
              </button>
            ))}
            <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
              <button
                className="btn-gold"
                style={{ flex: 1, justifyContent: 'center', fontSize: 14 }}
                onClick={() => handleNav('contact')}
              >
                Get Started
              </button>
              <a
                href="https://wa.me/254701192606"
                target="_blank"
                rel="noreferrer"
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  background: '#25D366',
                  color: COLORS.white,
                  textDecoration: 'none',
                  borderRadius: 4,
                  padding: '14px',
                  fontWeight: 700,
                  fontSize: 14,
                  fontFamily: FONTS.body,
                }}
              >
                💬 WhatsApp
              </a>
            </div>
          </div>
        )}
      </nav>
    </>
  )
}
