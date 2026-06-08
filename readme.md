# 🏨 Tesfaye Olympic Hotel — 30-Day Website Launch Roadmap

> **Mission:** Get the client so impressed they rent immediately.  
> **Stack:** React + TypeScript + Vite + Tailwind CSS + shadcn/ui  
> **Aesthetic:** Luxury dark gold — Ethiopian warmth meets world-class hospitality

---

## 📁 Project Structure

```
tesfaye-hotel/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── hotel/                    ← Custom hotel components
│   │   │   ├── Navbar.tsx            ← Sticky nav with scroll behavior
│   │   │   ├── Hero.tsx              ← Full-screen hero + booking bar
│   │   │   ├── Rooms.tsx             ← Room cards with hover effects
│   │   │   ├── Amenities.tsx         ← Amenities grid + image layout
│   │   │   ├── Gallery.tsx           ← Masonry grid + lightbox
│   │   │   ├── Reviews.tsx           ← Testimonial slider
│   │   │   ├── Contact.tsx           ← Contact info + inquiry form
│   │   │   └── Footer.tsx            ← Footer with links
│   │   └── ui/                       ← shadcn/ui components (40+)
│   ├── data/
│   │   └── hotel.ts                  ← All hotel content & room data
│   ├── hooks/                        ← Custom React hooks
│   ├── types/                        ← TypeScript types
│   ├── lib/
│   │   └── utils.ts                  ← Utility functions
│   ├── App.tsx                       ← Root component
│   ├── App.css
│   ├── index.css                     ← Global styles + fonts
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 🗓️ 30-Day Sprint Plan

### Week 1 — Foundation (Days 1–7)
| Day | Task | Status |
|-----|------|--------|
| 1 | Set up project structure + design system | ✅ Done |
| 2 | Navbar + Hero section with booking bar | ✅ Done |
| 3 | Rooms section with hover effects | ✅ Done |
| 4 | Amenities section with icon grid | ✅ Done |
| 5 | Gallery with lightbox | ✅ Done |
| 6 | Reviews/Testimonials section | ✅ Done |
| 7 | Contact form + Footer | ✅ Done |

### Week 2 — Polish & Real Content (Days 8–14)
| Day | Task |
|-----|------|
| 8 | Replace placeholder images with real hotel photos |
| 9 | Add real room prices and availability |
| 10 | Integrate actual Google Maps embed |
| 11 | Add smooth scroll animations (Framer Motion) |
| 12 | Mobile responsiveness audit |
| 13 | Performance optimization + lazy loading |
| 14 | First client review & feedback session |

### Week 3 — Features & SEO (Days 15–21)
| Day | Task |
|-----|------|
| 15 | WhatsApp booking integration |
| 16 | Online booking form with date validation |
| 17 | SEO meta tags + Open Graph for social sharing |
| 18 | Add FAQ section |
| 19 | Add Ethiopian payment options (Telebirr/CBE) |
| 20 | Multi-language support (Amharic + English) |
| 21 | Second client review |

### Week 4 — Launch (Days 22–30)
| Day | Task |
|-----|------|
| 22 | Domain setup + hosting (Netlify/Vercel) |
| 23 | Google Business Profile integration |
| 24 | Analytics setup (Google Analytics) |
| 25 | Speed test & Core Web Vitals fix |
| 26 | Cross-browser testing |
| 27 | Final QA + content review with client |
| 28 | Soft launch + share with local networks |
| 29 | WhatsApp & Facebook Marketing assets |
| 30 | 🚀 Full launch + handoff to client |

---

## 🎨 Design System

### Colors
```
Primary Gold:    #c9a84c  ← Brand identity
Gold Light:      #e8c56a  ← Hover states
Dark BG:         #0a0a0a  ← Main background
Dark 2:          #111111  ← Card backgrounds
Dark 3:          #050505  ← Footer
```

### Typography
```
Display:  Cormorant Garamond (serif) — headings, hotel name
Body:     Jost (geometric sans) — text, UI labels
```

### Custom Components Built
1. **Navbar** — Transparent → solid scroll transition, mobile menu
2. **Hero** — Parallax bg, animated stat bar, inline booking widget
3. **RoomCard** — Hover reveal features + price + CTA
4. **AmenitiesGrid** — Icon grid with hover glow
5. **Gallery** — Masonry layout + fullscreen lightbox
6. **TestimonialSlider** — Auto-advance with dot navigation
7. **ContactForm** — Minimalist underline inputs
8. **BookingBar** — Date pickers + guest selector

---

## 🚀 Next Features to Add

- [ ] WhatsApp floating button
- [ ] Amharic language toggle
- [ ] Booking confirmation email
- [ ] Room availability calendar
- [ ] Instagram feed integration
- [ ] Special offers popup
- [ ] Telebirr / CBE payment gateway

---

## 📞 Client Contact

**Tesfaye Olympic Hotel**  
Address: G7V9+MVV, Adama, Ethiopia  
Phone: 091 391 4745  
Google Rating: 4.0 ⭐ (24 reviews)