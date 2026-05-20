// ─── Brand Colors ───
export const COLORS = {
  gold: '#C9A84C',
  navy: '#0B1E3E',
  red: '#C0392B',
  redLight: '#e74c3c',
  white: '#ffffff',
  black: '#0a0a0a',
  dark: '#060f1e',
  navyLight: '#122848',
  goldLight: '#f0d080',
  gray: '#f8f9fc',
}

// ─── Fonts ───
export const FONTS = {
  display: "'Playfair Display', Georgia, serif",
  body: "'DM Sans', 'Segoe UI', sans-serif",
}

// ─── Forex Images (Unsplash — all trading/finance related) ───
export const IMAGES = {
  // Hero background - trading charts
  hero: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1600&q=85&fit=crop',
  // Candlestick charts
  candlesticks: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?w=900&q=85&fit=crop',
  // Trading on laptop
  tradingLaptop: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=900&q=85&fit=crop',
  // Gold bars / Gold market
  gold: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=800&q=85&fit=crop',
  // Currency notes
  currency: 'https://images.unsplash.com/photo-1580519542036-c47de6196ba5?w=800&q=85&fit=crop',
  // Forex dashboard / multiple screens
  dashboard: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=900&q=85&fit=crop',
  // Market analysis - person looking at charts
  analysis: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=85&fit=crop',
  // Phone trading app
  phoneTrade: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=700&q=85&fit=crop',
  // Bull/Bear statue
  wallStreet: 'https://images.unsplash.com/photo-1504805572947-34fad45aed93?w=800&q=85&fit=crop',
  // Team / mentorship
  mentorship: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=85&fit=crop',
  // Psychology / mindset
  mindset: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=85&fit=crop',
  // Copy trading signals on phone
  signals: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=85&fit=crop',
  // Account / profit growth
  profit: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&q=85&fit=crop',
  // EUR USD forex trading chart
  eurUsd: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=700&q=85&fit=crop&crop=right',
  // Boom crash indices
  indices: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=700&q=85&fit=crop',
  // Online course / education
  course: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=85&fit=crop',
  // About section team
  about: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=900&q=85&fit=crop',
}

// ─── Forex Ticker Pairs ───
export const TICKER_PAIRS = [
  { pair: 'EUR/USD', val: '1.0842', chg: '+0.12%', up: true },
  { pair: 'GBP/USD', val: '1.2671', chg: '+0.08%', up: true },
  { pair: 'USD/JPY', val: '149.32', chg: '-0.21%', up: false },
  { pair: 'XAU/USD', val: '2,341.50', chg: '+0.45%', up: true },
  { pair: 'USD/CHF', val: '0.9104', chg: '-0.06%', up: false },
  { pair: 'AUD/USD', val: '0.6583', chg: '+0.17%', up: true },
  { pair: 'NZD/USD', val: '0.5941', chg: '-0.09%', up: false },
  { pair: 'EUR/GBP', val: '0.8556', chg: '+0.03%', up: true },
  { pair: 'USD/CAD', val: '1.3621', chg: '-0.11%', up: false },
  { pair: 'BOOM 500', val: '91,240', chg: '+1.20%', up: true },
  { pair: 'CRASH 500', val: '8,832', chg: '-0.88%', up: false },
  { pair: 'US30', val: '38,420', chg: '+0.55%', up: true },
  { pair: 'NAS100', val: '17,850', chg: '+0.32%', up: true },
]

// ─── NAV LINKS ───
export const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Why Us', id: 'why-us' },
  { label: 'Testimonials', id: 'testimonials' },
  { label: 'Contact', id: 'contact' },
]

// ─── Statistics ───
export const STATS = [
  { val: '1000', suffix: '+', label: 'Traders Mentored' },
  { val: '95', suffix: '%', label: 'Signal Accuracy' },
  { val: '3', suffix: '+', label: 'Years Experience' },
  { val: '24', suffix: '/7', label: 'Market Coverage' },
]

// ─── Services ───
export const SERVICE_TABS = [
  { id: 0, icon: '⚡', label: 'VIP Signals', color: '#C9A84C' },
  { id: 1, icon: '🔁', label: 'Copy Trading', color: '#2980b9' },
  { id: 2, icon: '💼', label: 'Account Mgmt', color: '#27ae60' },
  { id: 3, icon: '🧠', label: 'Psychology', color: '#8e44ad' },
  { id: 4, icon: '📚', label: 'Forex Courses', color: '#C0392B' },
]

export const SIGNAL_TIERS = [
  { period: 'Monthly', price: '$30', highlight: false },
  { period: '2 Months', price: '$50', highlight: false },
  { period: '6 Months', price: '$100', highlight: true, badge: 'BEST VALUE' },
  { period: '1 Year', price: '$250', highlight: false },
  { period: 'Lifetime', price: '$500', highlight: false },
]

export const SIGNAL_FEATURES = [
  'Gold Scalping Signals',
  'Currency Pair Signals',
  'Boom & Crash Signals',
  'Indices Signals',
  'Real-Time Market Alerts',
  'Daily Market Analysis',
]

export const PSYCH_TOPICS = [
  { icon: '🧘', t: 'Emotional Control' },
  { icon: '⚖️', t: 'Trading Discipline' },
  { icon: '⏳', t: 'Patience' },
  { icon: '🛡️', t: 'Risk Mindset' },
  { icon: '😨', t: 'Fear of Loss' },
  { icon: '💰', t: 'Greed Management' },
  { icon: '🔄', t: 'Revenge Trading' },
  { icon: '💪', t: 'Confidence Building' },
  { icon: '📅', t: 'Consistency & Routine' },
  { icon: '🎯', t: 'Trading Under Pressure' },
  { icon: '📊', t: 'Win/Loss Streaks' },
  { icon: '🪞', t: 'Trading Identity' },
]

export const COURSES = [
  {
    name: 'Beginner Forex Course',
    price: '$70',
    level: 1,
    desc: 'Master the fundamentals of forex trading from scratch. Learn charts, candlesticks, and your first strategy.',
    color: '#2980b9',
    highlight: false,
  },
  {
    name: 'Intermediate Course',
    price: '$100',
    level: 2,
    desc: 'Advanced technical analysis, indicators, trade management and developing your own trading system.',
    color: '#27ae60',
    highlight: false,
  },
  {
    name: 'Advanced Forex Course',
    price: '$200',
    level: 3,
    desc: 'Professional-grade Smart Money Concepts, ICT strategies, and institutional trading methods.',
    color: '#C9A84C',
    highlight: false,
  },
  {
    name: 'Forex Mentorship',
    price: '$250',
    level: 4,
    desc: 'One-on-one coaching with a professional trader plus full VIP signals included.',
    color: '#C0392B',
    highlight: true,
    badge: 'MOST POPULAR',
    note: '+ Signals',
  },
]

// ─── Why Choose Us ───
export const WHY_FEATURES = [
  {
    icon: '🎓',
    title: 'Professional Mentorship',
    desc: 'Learn directly from experienced forex professionals with proven live market track records.',
    accent: 'gold',
  },
  {
    icon: '🎯',
    title: 'Accurate Market Analysis',
    desc: 'Data-driven technical and fundamental analysis delivered daily to keep you ahead of the markets.',
    accent: 'red',
  },
  {
    icon: '🌱',
    title: 'Beginner Friendly',
    desc: 'Our structured curriculum welcomes complete beginners and guides them to consistent profitability.',
    accent: 'gold',
  },
  {
    icon: '⚖️',
    title: 'Trading Discipline',
    desc: 'We instill the habits and mindset required for long-term success — not quick, unsustainable wins.',
    accent: 'red',
  },
  {
    icon: '⚡',
    title: 'Fast Support',
    desc: 'Get quick answers and trade assistance through our responsive 24/7 community and support team.',
    accent: 'gold',
  },
  {
    icon: '🛡️',
    title: 'Risk Management',
    desc: 'Strict risk management protocols to protect your capital while maximizing profit potential.',
    accent: 'red',
  },
]

// ─── Testimonials ───
export const TESTIMONIALS = [
  {
    name: 'David M.',
    location: 'Nairobi, Kenya',
    quote: 'The psychology coaching completely transformed my trading mindset. I went from emotional, reactive trading to calm, disciplined execution. My consistency has never been better.',
    rating: 5,
    avatar: 'DM',
    service: 'Psychology Coaching',
  },
  {
    name: 'Sarah K.',
    location: 'Lagos, Nigeria',
    quote: 'Their VIP signals are accurate and professional. I\'ve been a member for 6 months and have never seen such quality analysis combined with real-time alerts. Worth every cent.',
    rating: 5,
    avatar: 'SK',
    service: 'VIP Signals',
  },
  {
    name: 'James O.',
    location: 'Accra, Ghana',
    quote: 'I became more disciplined and confident after joining Bluestocks. The mentorship programme is world-class and the instructors genuinely care about your success.',
    rating: 5,
    avatar: 'JO',
    service: 'Forex Mentorship',
  },
  {
    name: 'Amina T.',
    location: 'Dar es Salaam',
    quote: 'The beginner course gave me a solid foundation I could build on. Within 3 months I was making consistent profits. The community support is incredible.',
    rating: 5,
    avatar: 'AT',
    service: 'Beginner Course',
  },
  {
    name: 'Peter N.',
    location: 'Kampala, Uganda',
    quote: 'Account management service is outstanding. They target 2-10% daily and consistently hit those marks. Transparent reporting and professional communication throughout.',
    rating: 5,
    avatar: 'PN',
    service: 'Account Management',
  },
  {
    name: 'Grace L.',
    location: 'Mombasa, Kenya',
    quote: 'I was skeptical at first but after seeing real results from their signals, I enrolled in the mentorship programme. The ROI on my education has been phenomenal.',
    rating: 5,
    avatar: 'GL',
    service: 'VIP Signals',
  },
]

// ─── SERVICES ───
export const COPY_TRADING_FEATURES = [
  'Automated strategy execution',
  'Professional risk management',
  'Consistent professional trade setups',
  'Real-time trade mirroring',
  'Monthly performance reports',
  'Full transparency & accountability',
]
