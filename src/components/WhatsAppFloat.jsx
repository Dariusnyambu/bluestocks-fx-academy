export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/254701192606?text=Hello%20Bluestocks%20FX%20Academy%2C%20I%27m%20interested%20in%20your%20services"
      target="_blank"
      rel="noreferrer"
      title="Chat on WhatsApp"
      className="animate-pulse-gold"
      style={{
        position: 'fixed',
        bottom: 28,
        right: 28,
        width: 58,
        height: 58,
        borderRadius: '50%',
        background: '#25D366',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 26,
        textDecoration: 'none',
        zIndex: 999,
        boxShadow: '0 4px 20px rgba(37,211,102,0.5)',
        transition: 'transform 0.25s ease',
      }}
      onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.12)')}
      onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
    >
      💬
    </a>
  )
}
