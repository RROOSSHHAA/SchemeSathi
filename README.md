# Scheme Saathi

> **Discover Benefits. Understand Eligibility. Apply with Confidence.**  
> *AI-Powered Citizen Welfare Scheme Discovery and Assistance Platform*

---

## 📌 Overview

**Scheme Saathi** is a secure, citizen-centric government welfare scheme discovery and eligibility assistance platform. India hosts thousands of central and state government welfare programs, but eligible citizens frequently miss out due to information fragmentation, complex eligibility rules, and opaque application procedures.

Scheme Saathi solves this through:
- **Demographic & Economic Profile Matching**: Evaluates criteria such as age, state, district, family income, student/farmer status, and occupation.
- **Deterministic Eligibility Engine**: Evaluates criteria using clear logical rules (`LIKELY_MATCH`, `DOES_NOT_MATCH_KNOWN_CRITERIA`, `NEEDS_MORE_INFORMATION`, `NEEDS_SOURCE_VERIFICATION`) rather than relying on generative AI hallucinations for eligibility decisions.
- **Official Source Citations**: Traceable links and verification timestamps from official government portals (`gov.in`, `nic.in`, `maharashtra.gov.in`).
- **Step-by-Step Application Guidance**: Actionable document checklists and structured guides for official government portals.
- **Privacy & Security**: Zero collection of sensitive financial credentials (Aadhaar OTPs, bank passwords, UPI PINs).

> **Disclaimer**: Scheme Saathi is an independent citizen assistance platform. It is not an official government agency and does not submit applications on behalf of citizens. All applications are directed to official government portals.

---

## 🏛️ UI/UX Design System

Designed with a clean **Civic Sapphire & Cloud White** Bento and Split Editorial UI system tailored for Indian public service clarity:
- **Primary Text & Deep Civic Base (`navy` / `charcoal`)**: `#0F172A` (dark `#020617`)
- **Primary Brand Accent (`sapphire`)**: `#1E40AF` (hover `#1E3A8A`, light `#2563EB`, soft `#EFF6FF`) — Primary CTAs, active navigation, and interactive accents
- **Verified & Key Metrics (`teal` / `govsuccess`)**: `#0F766E` (light `#14B8A6`, dark `#115E59`, soft `#F0FDFA`)
- **National Tricolour Accents**: `#FF9933` (Saffron), `#FFFFFF` (White), `#138808` (India Green) — Top header accent bar, subtle orbital arcs, and animated tricolour wave ribbons
- **Canvas & Card Surfaces (`alabaster`)**: `#F8FAFC` (Cloud White background), `#FFFFFF` (flat `12px` cards with `shadow-sm`), `#F1F5F9` (soft slate surface)
- **Borders & Dividers (`govborder`)**: `#CBD5E1` (1px solid hairline borders)
- **Secondary & Muted Text (`charcoal-light` / `govmuted`)**: `#475569` / `#64748B`
- **Warning (`govwarning`)**: `#B45309`
- **Error (`goverror`)**: `#B91C1C`
- **Typography**: `Plus Jakarta Sans` for headings (`-0.02em` tracking) and `Inter` for body copy (`16px`, `1.625` line-height)

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, Vite, Tailwind CSS, React Router DOM, Axios, Lucide React, React Hook Form, Zod, Nexconn Chat SDK (`@nexconn/chat`, `@nexconn/engine`), `india-states-districts` |
| **Backend** | Node.js, Express.js, Helmet, CORS, Express Rate Limit, Zod, bcryptjs, jsonwebtoken, dotenv |
| **Database & Auth** | Supabase PostgreSQL (`@supabase/supabase-js`), Supabase Auth, Row Level Security (RLS) |
| **Integrations** | SerpAPI, You.com API, Ollama (Local LLM), Nexconn Sahayak Assistant |

---

## 📂 Project Structure

```text
SchemeSathi/
├── backend/
│   ├── migrations/               # Supabase SQL migrations (profiles, schemes, rules, etc.)
│   ├── src/
│   │   ├── config/              # Environment & Supabase client initialization
│   │   ├── middleware/          # Helmet, rate-limiting, error handling, auth
│   │   ├── routes/              # Health, schemes, chat, application tracker & document vault
│   │   ├── services/            # Chat intent, Nexconn, SerpAPI, You.com, Q&A & official sources
│   │   ├── app.js               # Express application configuration
│   │   └── server.js            # Server entrypoint
│   ├── tests/                   # Automated tests
│   ├── .env.example             # Backend configuration template
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   ├── assets/              # Official emblems, Scheme Saathi logo & hero visual
│   │   └── data/                # Static welfare directory data
│   ├── src/
│   │   ├── components/
│   │   │   ├── apply/           # Scheme application modal & guided steps
│   │   │   ├── chat/            # Sahayak chatbot widget & floating launcher
│   │   │   ├── common/          # Shared UI helpers
│   │   │   ├── home/            # HeroBanner, FeaturedSchemes, Directories, Notices, Modals
│   │   │   └── layout/          # Deep Civic Sapphire TopHeader & PortalFooter
│   │   ├── data/                # Local fallback datasets
│   │   ├── pages/               # ApplySchemePage, DocumentsPage, ApplicationTrackerPage, AboutUsPage
│   │   ├── services/            # Axios API client & multi-language service
│   │   ├── styles/              # Tailwind CSS, CSS custom properties & tricolour animations
│   │   ├── App.jsx              # Main routing application
│   │   └── main.jsx             # React entrypoint
│   ├── .env.example             # Frontend configuration template
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js** v18+ (tested on v24)
- **npm** v9+
- A free **Supabase** project (for PostgreSQL database & Auth)

### 2. Backend Configuration
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Copy the `.env.example` file to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Open `.env` and fill in your Supabase credentials:
   ```env
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   JWT_SECRET=your-secure-jwt-secret-at-least-32-chars
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```
   Backend will run at: `http://localhost:5000`  
   Health check: `http://localhost:5000/api/v1/health`

### 3. Frontend Configuration
1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   Frontend will run at: `http://localhost:5173`

---

## 🔒 Security Principles
- **No Secret Leaks**: All provider API keys and service-role keys reside exclusively in `backend/.env`.
- **Zero Frontend Secrets**: The React bundle never receives private keys.
- **Strict Row Level Security (RLS)**: Citizens can only access and modify their own records.
- **Input Validation**: All incoming requests are strictly validated using Zod.
- **Defense in Depth**: Helmet headers, origin-restricted CORS, and express rate limiters enabled.
