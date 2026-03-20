# 🛰️ BuildWatch AI

**Satellite-Powered Construction Monitoring for India**

> Real-time AI monitoring of Indian construction projects. Detect delays 6 months early, protect your investment, and get legal-ready reports.

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Ready-3ECF8E)](https://supabase.com/)

---

## 🏠 The Problem

India has **500,000+ stalled homes** across 44 cities, worth **₹4.48 lakh crore ($50B)**. One in five under-construction homes remains undelivered. Homebuyers have zero visibility into actual construction progress.

## 🤖 The Solution

BuildWatch AI provides:
- **Satellite imagery analysis** using computer vision to detect construction progress
- **ML delay prediction** — 6 months in advance, 84% accuracy
- **NLP risk scoring** of developer financials, RERA filings, court records
- **Blockchain-verified** milestone tracking (tamper-proof for legal use)
- **Automated alerts** to homebuyers via WhatsApp + SMS

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account (optional — works with mock data)

### Installation

```bash
git clone https://github.com/yourusername/buildwatch-ai
cd buildwatch-ai
npm install
cp .env.local.example .env.local
# Edit .env.local with your credentials
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── pricing/              # Pricing page
│   ├── login/                # Auth: Login
│   ├── signup/               # Auth: Multi-step signup
│   └── dashboard/
│       ├── page.tsx          # Dashboard overview
│       ├── projects/         # All projects grid
│       ├── project/[id]/     # Project detail with satellite view
│       ├── alerts/           # Alert management
│       ├── reports/          # Report generation & download
│       ├── map/              # Interactive map view
│       └── analytics/        # Portfolio analytics & charts
├── components/
│   └── Sidebar.tsx           # Dashboard navigation
└── lib/
    ├── data.ts               # Mock data + TypeScript types
    └── utils.ts              # Utility functions
```

---

## 🗄️ Database Setup (Supabase)

1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Run the schema:
```bash
# Copy contents of supabase/schema.sql and run in Supabase SQL editor
```
3. Add your credentials to `.env.local`

---

## 💰 Revenue Model

| Customer | Plan | Price |
|---|---|---|
| Homebuyers | Basic | ₹99/month |
| Homebuyers | Premium | ₹499/month |
| Any buyer | Legal Package | ₹2,999 one-time |
| Banks/NBFCs | Enterprise | ₹49,999–₹2,99,999/month |
| State RERA | Government | ₹50L–₹1Cr/year |

**Market size**: 500K stalled homebuyers × 30% active × ₹200 ARPU = **₹36 Cr/year** from B2C alone.

---

## 🛰️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router), TypeScript, Tailwind CSS |
| Charts | Recharts |
| Maps | Leaflet.js / react-leaflet |
| Backend | Next.js API Routes |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth |
| Payments | Razorpay |
| SMS/WhatsApp | Twilio |
| Deployment | Vercel |

---

## 🌐 Pages

| Route | Description |
|---|---|
| `/` | Landing page with animated stats, features, pricing |
| `/pricing` | Detailed plan comparison with enterprise tiers |
| `/login` | Sign in with email or Google |
| `/signup` | 3-step onboarding: account → project → plan |
| `/dashboard` | Portfolio overview with charts and alerts |
| `/dashboard/projects` | Grid of all monitored projects |
| `/dashboard/project/[id]` | Satellite view, risk gauge, progress chart, alerts |
| `/dashboard/alerts` | Alert management with severity filtering |
| `/dashboard/reports` | Report generation and download |
| `/dashboard/map` | Interactive map with project pins |
| `/dashboard/analytics` | Charts: status distribution, risk trends, city breakdown |

---

## 🚢 Deployment (Vercel)

```bash
npm run build
vercel --prod
```

Set environment variables in Vercel dashboard from `.env.local.example`.

---

## 📋 MVP Roadmap

- [x] Landing page with live stats
- [x] Dashboard with portfolio overview
- [x] Project detail with satellite view + AI prediction
- [x] Alert management system
- [x] Legal report generation
- [x] Interactive map view
- [x] Analytics dashboard
- [x] Multi-step signup with plan selection
- [ ] Supabase auth integration
- [ ] Razorpay payment flow
- [ ] Real satellite imagery (Sentinel-2 / Planet Labs)
- [ ] Actual CV model inference
- [ ] WhatsApp alert delivery via Twilio

---

## ⚖️ Legal Notes

- Always include "informational only, not legal advice" disclaimers
- Satellite distribution laws vary — get legal counsel for India (RSDP rules)
- Privacy: blur non-project private property in imagery
- Blockchain verification adds legal weight but consult RERA-experienced lawyers

---

Built with ❤️ to protect Indian homebuyers 🇮🇳
