import { useState, useEffect, useRef } from 'react'

export default function Counter({ target, suffix = '', prefix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef()
  const started = useRef(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const num = parseInt(String(target).replace(/\D/g, ''))
          const duration = 2200
          const step = num / (duration / 16)
          let cur = 0
          const timer = setInterval(() => {
            cur = Math.min(cur + step, num)
            setCount(Math.floor(cur))
            if (cur >= num) clearInterval(timer)
          }, 16)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [target])

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  )
}
