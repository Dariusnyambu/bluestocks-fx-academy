import { TICKER_PAIRS, COLORS, FONTS } from '../constants'

export default function Ticker() {
  const doubled = [...TICKER_PAIRS, ...TICKER_PAIRS]

  return (
    <div
      style={{
        background: COLORS.navy,
        borderBottom: `1px solid rgba(201,168,76,0.2)`,
        overflow: 'hidden',
        padding: '7px 0',
        position: 'relative',
        zIndex: 101,
      }}
    >
      {/* Live badge */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: 72,
          background: COLORS.red,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2,
          fontSize: 11,
          fontWeight: 800,
          color: COLORS.white,
          letterSpacing: 1.5,
          fontFamily: FONTS.body,
        }}
      >
        LIVE
      </div>

      <div
        className="animate-ticker"
        style={{
          display: 'flex',
          width: 'max-content',
          paddingLeft: 80,
        }}
      >
        {doubled.map((p, i) => (
          <span
            key={i}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '0 26px',
              whiteSpace: 'nowrap',
              fontFamily: FONTS.body,
              fontSize: 12.5,
              color: COLORS.white,
              borderRight: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <span style={{ color: COLORS.gold, fontWeight: 700 }}>{p.pair}</span>
            <span style={{ color: 'rgba(255,255,255,0.85)' }}>{p.val}</span>
            <span
              style={{
                color: p.up ? '#27ae60' : COLORS.red,
                fontWeight: 700,
                fontSize: 11,
              }}
            >
              {p.up ? '▲' : '▼'} {p.chg}
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}
