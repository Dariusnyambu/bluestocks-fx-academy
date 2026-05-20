// Framer Motion animation variants

export const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay: i * 0.1,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: (i = 0) => ({
    opacity: 1,
    transition: {
      duration: 0.6,
      delay: i * 0.08,
    },
  }),
}

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      delay: i * 0.1,
      ease: 'backOut',
    },
  }),
}

export const slideLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

export const slideRight = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

export const cardHover = {
  rest: { y: 0, boxShadow: '0 4px 16px rgba(0,0,0,0.06)' },
  hover: { y: -6, boxShadow: '0 16px 48px rgba(0,0,0,0.14)' },
}

export const cardHoverGold = {
  rest: { y: 0, boxShadow: '0 4px 16px rgba(0,0,0,0.06)', borderColor: '#eeeeee' },
  hover: { y: -6, boxShadow: '0 16px 48px rgba(201,168,76,0.18)', borderColor: '#C9A84C' },
}
