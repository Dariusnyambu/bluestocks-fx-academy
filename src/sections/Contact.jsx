import { useState } from 'react'
import { COLORS, FONTS, IMAGES } from '../constants'
import SectionTag from '../components/SectionTag'
import ForexImage from '../components/ForexImage'

const SERVICES_LIST = [
  'VIP Signals — Monthly ($30)',
  'VIP Signals — 6 Months ($100)',
  'VIP Signals — Lifetime ($500)',
  'Copy Trading ($300 min deposit)',
  'Account Management ($1000+)',
  'Trading Psychology Coaching',
  'Beginner Forex Course ($70)',
  'Intermediate Forex Course ($100)',
  'Advanced Forex Course ($200)',
  'Forex Mentorship ($250 + signals)',
  'All 4 Courses Bundle ($250)',
]

function FormInput({ label, type = 'text', placeholder, value, onChange, required }) {
  const [focused, setFocused] = useState(false)
  return (
    <div>
      <label
        style={{
          display: 'block',
          color: 'rgba(255,255,255,0.7)',
          fontSize: 13,
          fontWeight: 500,
          marginBottom: 7,
          letterSpacing: 0.3,
          fontFamily: FONTS.body,
        }}
      >
        {label} {required && <span style={{ color: COLORS.red }}>*</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="form-input"
        style={{
          borderColor: focused ? COLORS.gold : 'rgba(255,255,255,0.15)',
          boxShadow: focused ? `0 0 0 3px rgba(201,168,76,0.12)` : 'none',
        }}
      />
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [selectFocused, setSelectFocused] = useState(false)
  const [textareaFocused, setTextareaFocused] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.phone.trim()) e.phone = 'Phone number is required'
    if (!form.email.trim()) e.email = 'Email is required'
    if (!form.service) e.service = 'Please select a service'
    return e
  }

  const handleSubmit = () => {
    const e = validate()
    if (Object.keys(e).length > 0) {
      setErrors(e)
      return
    }
    setErrors({})
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1600)
  }

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  return (
    <section
      id="contact"
      style={{
        padding: 'clamp(60px,10vw,120px) 20px',
        background: COLORS.navy,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decorations */}
      <div style={{ position: 'absolute', top: -120, right: -120, width: 440, height: 440, borderRadius: '50%', background: `radial-gradient(circle, rgba(201,168,76,0.1) 0%, transparent 70%)`, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -80, left: -80, width: 320, height: 320, borderRadius: '50%', background: `radial-gradient(circle, rgba(192,57,43,0.1) 0%, transparent 70%)`, pointerEvents: 'none' }} />
      <div className="grid-bg" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.4 }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 52 }}>
          <SectionTag center>Get In Touch</SectionTag>
          <h2
            style={{
              fontFamily: FONTS.display,
              fontWeight: 800,
              fontSize: 'clamp(28px,4vw,52px)',
              color: '#fff',
            }}
          >
            Start Your Trading{' '}
            <span style={{ color: COLORS.gold }}>Journey Today</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 16, maxWidth: 500, margin: '14px auto 0', lineHeight: 1.7 }}>
            Fill in the form below and our team will get back to you within{' '}
            <span style={{ color: COLORS.red, fontWeight: 600 }}>24 hours</span>
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 'clamp(32px,5vw,64px)',
            alignItems: 'start',
          }}
        >
          {/* ── Left: Info + Images ── */}
          <div className="reveal">
            {/* Contact cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 28 }}>
              {[
                { icon: '📞', label: 'Phone / WhatsApp', value: '+254 701 192 606', href: 'tel:+254701192606', color: COLORS.gold },
                { icon: '💬', label: 'WhatsApp Chat', value: 'Chat with us directly', href: 'https://wa.me/254701192606', color: '#25D366' },
                { icon: '📍', label: 'Base Location', value: 'Nairobi, Kenya (Online Globally)', href: '#', color: COLORS.red },
              ].map((c, i) => (
                <a
                  key={i}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: 14, textDecoration: 'none', padding: '14px 18px', background: 'rgba(255,255,255,0.05)', border: `1px solid rgba(255,255,255,0.08)`, borderRadius: 10, transition: 'all 0.25s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = c.color; e.currentTarget.style.background = 'rgba(255,255,255,0.08)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
                >
                  <div style={{ width: 44, height: 44, borderRadius: 10, background: `${c.color}22`, border: `1px solid ${c.color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>
                    {c.icon}
                  </div>
                  <div>
                    <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, letterSpacing: 0.5, textTransform: 'uppercase', fontWeight: 600 }}>{c.label}</div>
                    <div style={{ color: c.color, fontWeight: 600, fontSize: 15, marginTop: 2 }}>{c.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/254701192606?text=Hello%20Bluestocks%20FX%20Academy%2C%20I%27m%20interested%20in%20your%20services"
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                background: '#25D366',
                color: '#fff',
                textDecoration: 'none',
                padding: '16px 24px',
                borderRadius: 8,
                fontWeight: 700,
                fontSize: 16,
                fontFamily: FONTS.body,
                marginBottom: 28,
                transition: 'all 0.3s',
                justifyContent: 'center',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 28px rgba(37,211,102,0.4)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '' }}
            >
              <span style={{ fontSize: 22 }}>💬</span>
              Chat on WhatsApp Now
            </a>

            {/* Images */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <ForexImage
                src={IMAGES.tradingLaptop}
                alt="Professional forex trading setup"
                height={170}
                overlay
                overlayContent={
                  <div>
                    <div style={{ color: COLORS.gold, fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>PROFESSIONAL SETUP</div>
                    <div style={{ color: '#fff', fontSize: 15, fontWeight: 700 }}>Trade Like The Pros</div>
                  </div>
                }
              />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <ForexImage
                  src={IMAGES.gold}
                  alt="Gold XAU/USD trading"
                  height={110}
                  overlay
                  overlayContent={<div style={{ color: COLORS.gold, fontSize: 12, fontWeight: 700 }}>XAU/USD</div>}
                />
                <ForexImage
                  src={IMAGES.indices}
                  alt="Indices trading BOOM CRASH"
                  height={110}
                  overlay
                  overlayContent={<div style={{ color: COLORS.red, fontSize: 12, fontWeight: 700 }}>BOOM/CRASH</div>}
                />
              </div>
            </div>

            {/* Red urgent notice */}
            <div
              style={{
                marginTop: 16,
                background: 'rgba(192,57,43,0.12)',
                border: '1px solid rgba(192,57,43,0.25)',
                borderLeft: `4px solid ${COLORS.red}`,
                borderRadius: 6,
                padding: '12px 16px',
              }}
            >
              <p style={{ margin: 0, fontSize: 13, color: COLORS.red, fontWeight: 600 }}>
                🔥 Limited VIP spots available this month. Book your consultation now!
              </p>
            </div>
          </div>

          {/* ── Right: Form ── */}
          <div className="reveal reveal-delay-2">
            <div
              className="glass"
              style={{
                borderRadius: 20,
                padding: 'clamp(24px,4vw,44px)',
                boxShadow: '0 24px 64px rgba(0,0,0,0.3)',
              }}
            >
              {submitted ? (
                <div style={{ textAlign: 'center', padding: 'clamp(32px,6vw,60px) 0' }}>
                  <div style={{ fontSize: 64, marginBottom: 16 }}>✅</div>
                  <div
                    style={{
                      display: 'inline-block',
                      background: 'rgba(39,174,96,0.15)',
                      border: '1px solid rgba(39,174,96,0.3)',
                      color: '#27ae60',
                      padding: '6px 16px',
                      borderRadius: 4,
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: 1,
                      textTransform: 'uppercase',
                      marginBottom: 16,
                    }}
                  >
                    Message Sent Successfully
                  </div>
                  <h3
                    style={{
                      fontFamily: FONTS.display,
                      fontWeight: 700,
                      fontSize: 28,
                      color: '#fff',
                      margin: '0 0 12px',
                    }}
                  >
                    Welcome to Bluestocks!
                  </h3>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15, lineHeight: 1.7, marginBottom: 32 }}>
                    Our team will get back to you within <span style={{ color: COLORS.gold }}>24 hours</span>.
                    In the meantime, join our WhatsApp community!
                  </p>
                  <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                    <a
                      href="https://wa.me/254701192606"
                      target="_blank"
                      rel="noreferrer"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#25D366', color: '#fff', textDecoration: 'none', borderRadius: 4, padding: '13px 24px', fontWeight: 700, fontSize: 14, fontFamily: FONTS.body }}
                    >
                      💬 Join WhatsApp
                    </a>
                    <button
                      className="btn-outline"
                      onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', email: '', service: '', message: '' }) }}
                    >
                      Send Another
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h3
                    style={{
                      fontFamily: FONTS.display,
                      fontWeight: 700,
                      fontSize: 'clamp(22px,3vw,28px)',
                      color: '#fff',
                      margin: '0 0 6px',
                    }}
                  >
                    Book a Free Consultation
                  </h3>
                  <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, marginBottom: 28 }}>
                    Tell us about your goals and we'll recommend the best service for you
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                    {/* Name */}
                    <div>
                      <FormInput
                        label="Full Name"
                        placeholder="Darius Nyambu"
                        value={form.name}
                        onChange={set('name')}
                        required
                      />
                      {errors.name && <div style={{ color: COLORS.red, fontSize: 12, marginTop: 4 }}>⚠ {errors.name}</div>}
                    </div>

                    {/* Phone */}
                    <div>
                      <FormInput
                        label="Phone Number"
                        type="tel"
                        placeholder="0708039015"
                        value={form.phone}
                        onChange={set('phone')}
                        required
                      />
                      {errors.phone && <div style={{ color: COLORS.red, fontSize: 12, marginTop: 4 }}>⚠ {errors.phone}</div>}
                    </div>

                    {/* Email */}
                    <div>
                      <FormInput
                        label="Email Address"
                        type="email"
                        placeholder="yourname@email.com"
                        value={form.email}
                        onChange={set('email')}
                        required
                      />
                      {errors.email && <div style={{ color: COLORS.red, fontSize: 12, marginTop: 4 }}>⚠ {errors.email}</div>}
                    </div>

                    {/* Service select */}
                    <div>
                      <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: 13, fontWeight: 500, marginBottom: 7, fontFamily: FONTS.body }}>
                        Service Interested In <span style={{ color: COLORS.red }}>*</span>
                      </label>
                      <select
                        value={form.service}
                        onChange={set('service')}
                        onFocus={() => setSelectFocused(true)}
                        onBlur={() => setSelectFocused(false)}
                        style={{
                          width: '100%',
                          background: 'rgba(255,255,255,0.07)',
                          border: `1px solid ${selectFocused ? COLORS.gold : 'rgba(255,255,255,0.15)'}`,
                          borderRadius: 8,
                          padding: '13px 16px',
                          color: form.service ? '#fff' : 'rgba(255,255,255,0.3)',
                          fontFamily: FONTS.body,
                          fontSize: 15,
                          outline: 'none',
                          cursor: 'pointer',
                          boxShadow: selectFocused ? `0 0 0 3px rgba(201,168,76,0.12)` : 'none',
                          transition: 'border-color 0.25s, box-shadow 0.25s',
                        }}
                      >
                        <option value="" style={{ background: COLORS.navy }}>Select a service...</option>
                        {SERVICES_LIST.map(s => (
                          <option key={s} value={s} style={{ background: COLORS.navy }}>{s}</option>
                        ))}
                      </select>
                      {errors.service && <div style={{ color: COLORS.red, fontSize: 12, marginTop: 4 }}>⚠ {errors.service}</div>}
                    </div>

                    {/* Message */}
                    <div>
                      <label style={{ display: 'block', color: 'rgba(255,255,255,0.7)', fontSize: 13, fontWeight: 500, marginBottom: 7, fontFamily: FONTS.body }}>
                        Message / Goals
                      </label>
                      <textarea
                        placeholder="Tell us about your trading experience and what you'd like to achieve..."
                        value={form.message}
                        onChange={set('message')}
                        onFocus={() => setTextareaFocused(true)}
                        onBlur={() => setTextareaFocused(false)}
                        rows={4}
                        style={{
                          width: '100%',
                          background: 'rgba(255,255,255,0.07)',
                          border: `1px solid ${textareaFocused ? COLORS.gold : 'rgba(255,255,255,0.15)'}`,
                          borderRadius: 8,
                          padding: '13px 16px',
                          color: '#fff',
                          fontFamily: FONTS.body,
                          fontSize: 15,
                          outline: 'none',
                          resize: 'vertical',
                          transition: 'border-color 0.25s, box-shadow 0.25s',
                          boxShadow: textareaFocused ? `0 0 0 3px rgba(201,168,76,0.12)` : 'none',
                        }}
                      />
                    </div>

                    {/* Submit */}
                    <button
                      className="btn-gold"
                      onClick={handleSubmit}
                      disabled={loading}
                      style={{ justifyContent: 'center', fontSize: 16, padding: '16px', width: '100%' }}
                    >
                      {loading ? (
                        <>
                          <span
                            className="animate-spin-loader"
                            style={{ width: 18, height: 18, border: `2px solid ${COLORS.navy}`, borderTopColor: 'transparent', borderRadius: '50%', display: 'inline-block' }}
                          />
                          Sending...
                        </>
                      ) : (
                        'Submit Enquiry →'
                      )}
                    </button>

                    {/* Divider */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.1)' }} />
                      <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12 }}>OR</span>
                      <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.1)' }} />
                    </div>

                    {/* WhatsApp alt */}
                    <a
                      href="https://wa.me/254701192606?text=Hello%20Bluestocks%20FX%20Academy%2C%20I%27m%20interested%20in%20your%20services"
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 10,
                        background: '#25D366',
                        color: '#fff',
                        textDecoration: 'none',
                        padding: '14px',
                        borderRadius: 8,
                        fontWeight: 700,
                        fontSize: 15,
                        fontFamily: FONTS.body,
                        transition: 'opacity 0.2s',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.opacity = '0.88' }}
                      onMouseLeave={e => { e.currentTarget.style.opacity = '1' }}
                    >
                      <span style={{ fontSize: 20 }}>💬</span> Contact via WhatsApp
                    </a>

                    <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.35)', fontSize: 12, margin: 0 }}>
                      🔒 Your information is safe and will never be shared
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
