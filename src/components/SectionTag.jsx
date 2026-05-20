export default function SectionTag({ children, variant = 'gold', center = false }) {
  return (
    <div
      className={variant === 'red' ? 'section-tag-red' : 'section-tag'}
      style={{ justifyContent: center ? 'center' : 'flex-start' }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: variant === 'red' ? '#C0392B' : '#C9A84C',
          display: 'inline-block',
          flexShrink: 0,
        }}
      />
      {children}
    </div>
  )
}
