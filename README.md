# 🔵 Bluestocks FX Academy — Premium Forex Platform

A modern, luxurious, fully responsive React web application for **Bluestocks FX Academy**.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📁 Project Structure

```
bluestocks-fx-academy/
├── index.html                        # HTML entry point (Google Fonts loaded here)
├── package.json                      # Dependencies & scripts
├── vite.config.js                    # Vite + React plugin config
├── tailwind.config.js                # Tailwind theme (gold, navy, crimson tokens)
├── postcss.config.js                 # PostCSS (Tailwind + Autoprefixer)
│
└── src/
    ├── main.jsx                      # ReactDOM root mount
    ├── App.jsx                       # Root component → renders HomePage
    ├── index.css                     # Global CSS (Tailwind directives + custom animations)
    │
    ├── constants/
    │   └── index.js                  # Brand colors, fonts, Unsplash images, all data arrays
    │
    ├── animations/
    │   └── variants.js               # Framer Motion animation variants (fadeUp, scaleIn, etc.)
    │
    ├── assets/                       # Static assets (place logo.png, favicon.svg here)
    │
    ├── components/                   # Reusable UI atoms
    │   ├── Counter.jsx               # Animated number counter (IntersectionObserver)
    │   ├── ForexImage.jsx            # Image with shimmer placeholder + graceful error fallback
    │   ├── SectionTag.jsx            # Gold/Red pill badge ("About Us", "Services", etc.)
    │   ├── WhatsAppFloat.jsx         # Fixed floating WhatsApp CTA button
    │   └── useReveal.js              # Custom hook — scroll-reveal via IntersectionObserver
    │
    ├── sections/                     # Full-width page sections (assembled in HomePage)
    │   ├── Ticker.jsx                # Live forex ticker (animated marquee, 13 pairs)
    │   ├── Navbar.jsx                # Sticky glass navbar + mobile hamburger menu
    │   ├── Hero.jsx                  # Full-screen hero (candlestick SVG BG, CTAs, badges)
    │   ├── About.jsx                 # Brand story, animated stats, image grid
    │   ├── Services.jsx              # Tabbed: VIP Signals, Copy Trading, Acct Mgmt,
    │   │                             #         Psychology Coaching, Forex Courses
    │   ├── WhyUs.jsx                 # 6 feature cards, image banners, stat highlights
    │   ├── Testimonials.jsx          # Interactive featured quote + 6-card grid
    │   ├── Contact.jsx               # Glassmorphism booking form with validation
    │   └── Footer.jsx                # Full footer — links, socials, pricing, disclaimer
    │
    └── pages/
        └── HomePage.jsx              # Assembles all sections + useReveal hook
```

---

## 🎨 Brand Design System

| Token       | Value       | Usage                                    |
|-------------|-------------|------------------------------------------|
| `gold`      | `#C9A84C`   | Primary accent — buttons, headings, CTAs |
| `navy`      | `#0B1E3E`   | Dark backgrounds, typography             |
| `red`       | `#C0392B`   | Urgency, error states, accent highlights |
| `white`     | `#FFFFFF`   | Page background, card surfaces           |
| `dark`      | `#060f1e`   | Footer background                        |

**Fonts:**
- `Playfair Display` — headings, display text (serif authority)
- `DM Sans` — body text, UI elements (clean modern sans)

---

## 📐 Responsive Breakpoints

| Breakpoint | Layout behaviour                          |
|------------|-------------------------------------------|
| `< 768px`  | Single column, stacked sections           |
| `768–900px`| 2-column grids where applicable           |
| `900px+`   | Full desktop layout, side-by-side grids   |

Mobile-specific:
- Navbar collapses to hamburger menu at `< 900px`
- Hero buttons stack vertically on mobile
- All grids use `auto-fit / minmax` for fluid responsiveness
- `clamp()` used throughout for fluid font sizes and spacing

---

## 🖼️ Forex Images

All images are loaded from **Unsplash** (no API key required):

| Variable          | Subject                        |
|-------------------|--------------------------------|
| `IMAGES.hero`     | Trading charts overview        |
| `IMAGES.candlesticks` | Candlestick chart closeup  |
| `IMAGES.gold`     | XAU/USD — gold bars            |
| `IMAGES.eurUsd`   | EUR/USD — currency coins       |
| `IMAGES.indices`  | Indices / stock market         |
| `IMAGES.dashboard`| Multi-screen trading setup     |
| `IMAGES.analysis` | Chart analysis on screen       |
| `IMAGES.phoneTrade`| Mobile trading app            |
| `IMAGES.signals`  | Signal alerts on phone         |
| `IMAGES.profit`   | Profit growth chart            |
| `IMAGES.mentorship`| Team/coaching session         |
| `IMAGES.mindset`  | Psychology / mindset           |
| `IMAGES.course`   | Online education               |
| `IMAGES.wallStreet`| Financial markets             |
| `IMAGES.about`    | Professional team              |

All images include a **shimmer loading placeholder** and a **fallback error state** via `ForexImage.jsx`.

---

## ⚡ Features

- ✅ Live forex ticker (13 currency pairs, animated marquee)
- ✅ Sticky glassmorphism navbar with active section tracking
- ✅ Mobile hamburger menu with smooth open/close
- ✅ Full-screen hero with SVG candlestick chart background
- ✅ Animated counters triggered on scroll
- ✅ Scroll-reveal animations on all sections
- ✅ 5-tab services panel (VIP Signals, Copy Trading, Account Management, Psychology, Courses)
- ✅ VIP Signals pricing tiers with highlighted best-value card
- ✅ All 4 Courses + Signals bundle deal
- ✅ Interactive testimonials (click card to expand in featured view)
- ✅ Glassmorphism booking form with validation + loading state + success screen
- ✅ Floating WhatsApp button (pulsing animation)
- ✅ WhatsApp CTAs throughout all sections
- ✅ Red accent colour used for urgency, callouts, and highlights
- ✅ Gold accent for premium elements and CTAs
- ✅ All image slots filled with relevant forex/trading photos
- ✅ Risk disclaimer in footer
- ✅ Fully mobile responsive (tested down to 320px)

---

## 📞 Contact Details (in app)

- **Phone / WhatsApp:** +254 701 192 606
- **WhatsApp link:** https://wa.me/254701192606

---

## 🛠 Tech Stack

| Tool            | Version  | Purpose                        |
|-----------------|----------|--------------------------------|
| React           | ^18.2    | UI framework                   |
| Vite            | ^5.0     | Build tool & dev server        |
| Tailwind CSS    | ^3.4     | Utility-first CSS              |
| Framer Motion   | ^11.0    | Animation variants (available) |
| Lucide React    | ^0.383   | Icon library (available)       |

---

## 📝 Customisation

1. **Update contact info:** Edit `src/constants/index.js` — change phone number, WhatsApp link
2. **Change images:** Replace `IMAGES` URLs in `src/constants/index.js` with your own
3. **Update prices:** Edit `SIGNAL_TIERS`, `COURSES` arrays in `src/constants/index.js`
4. **Add testimonials:** Add objects to `TESTIMONIALS` array in `src/constants/index.js`
5. **Brand colours:** Adjust `COLORS` in `src/constants/index.js` and `tailwind.config.js`

---

*Built with ❤️ for Bluestocks FX Academy — Nairobi, Kenya*
