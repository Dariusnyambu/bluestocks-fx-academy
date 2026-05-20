import { useState } from 'react'
import { COLORS } from '../constants'

export default function ForexImage({
  src,
  alt = 'Forex trading',
  height = 240,
  overlay = false,
  overlayContent,
  style = {},
  imgStyle = {},
  className = '',
}) {
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        width: '100%',
        height,
        borderRadius: 12,
        overflow: 'hidden',
        background: `linear-gradient(135deg, ${COLORS.navy}, ${COLORS.navyLight})`,
        ...style,
      }}
    >
      {/* Shimmer placeholder */}
      {!loaded && !error && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(90deg, ${COLORS.navy}80 0%, ${COLORS.navyLight}80 50%, ${COLORS.navy}80 100%)`,
            backgroundSize: '200% 100%',
            animation: 'shimmer 1.5s infinite',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span style={{ color: COLORS.gold, fontSize: 32, opacity: 0.4 }}>📊</span>
        </div>
      )}

      {/* Error fallback */}
      {error && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(135deg, ${COLORS.navy}, ${COLORS.navyLight})`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          <span style={{ fontSize: 40, opacity: 0.5 }}>📈</span>
          <span style={{ color: COLORS.gold, fontSize: 13, opacity: 0.6, fontWeight: 600 }}>
            {alt}
          </span>
        </div>
      )}

      {/* Actual image */}
      {!error && (
        <img
          src={src}
          alt={alt}
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            opacity: loaded ? 1 : 0,
            transition: 'opacity 0.4s ease',
            ...imgStyle,
          }}
        />
      )}

      {/* Optional overlay */}
      {overlay && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(135deg, ${COLORS.navy}80 0%, transparent 60%)`,
            display: 'flex',
            alignItems: 'flex-end',
            padding: 20,
          }}
        >
          {overlayContent}
        </div>
      )}
    </div>
  )
}
