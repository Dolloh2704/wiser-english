# Wiser English — Medical English & VSTEP Training Platform

<p align="left">
  <a href="https://wiser-english-cantho1.vercel.app/"><img src="https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" /></a>
  <img src="https://img.shields.io/badge/Next.js-16_App_Router-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Web_Speech_API-Listening_Engine-0284C7?style=for-the-badge" alt="Web Speech API" />
</p>

A production-ready, multi-page admission, placement testing, and mini-CRM web platform built for **Wiser English — Anh Văn Chuyên Ngành Y Khoa** (Can Tho, Vietnam). Designed specifically for medical, dental, and pharmacy students as well as healthcare professionals preparing for clinical English and B1/B2 VSTEP certification.

---

## Live Demo & Admin Portal Access

- **Live Website:** [https://wiser-english-cantho1.vercel.app/](https://wiser-english-cantho1.vercel.app/)
- **Admin Dashboard:** [https://wiser-english-cantho1.vercel.app/admin](https://wiser-english-cantho1.vercel.app/admin)
  - **Email:** `admin@wiserenglish.info`
  - **Password:** `Wiser@2026`
  - **One-Click Access:** Use the **"Đăng nhập nhanh (Chế độ Demo)"** button on `/admin` to explore the dashboard immediately.

> **Note on Demo SEO Toggle:** Search engine indexing is controlled by a single flag (`ENABLE_SEO_INDEXING`) in `src/lib/site.ts`, keeping `noindex, nofollow` enabled for client demos and switching to full production SEO in one edit.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router, Static Prerendering, `next/image`, `next/font`) |
| **Language** | TypeScript (strict mode) |
| **Styling & UI** | Tailwind CSS v4, Lucide Icons, WCAG AA contrast palette |
| **Audio Engine** | Browser Web Speech API (`window.speechSynthesis` — `en-US` / `en-GB`) |
| **State & Sync** | `localStorage` & `sessionStorage` reactive state layer (`src/lib/storage.ts`) with cross-component custom events |
| **Deployment** | Vercel CI/CD (AVIF/WebP image optimization & HTTP security headers) |

---

## Key Features

### 1. Multi-Page Architecture (App Router)
- **Home (`/`):** High-conversion overview featuring the Hero banner, Value Propositions, Featured Courses, Placement Test CTA banner, Student Testimonials, and Quick Registration Form.
- **Courses (`/khoa-hoc`):** Filterable course catalog (*Medical English, B1/B2 VSTEP, TOEIC 4 Skills, Applied Communication*), interactive Curriculum Modal (session-by-session syllabus), and side-by-side roadmap comparison table.
- **Opening Schedule (`/lich-khai-giang`):** Early-bird tuition voucher banner and responsive Offline (KDC 91B, Can Tho) / Online (Zoom) class schedule with live seat & status badges.
- **Medical Translation (`/bien-phien-dich`):** Specialized service page for scientific abstracts, medical records, pharmaceutical leaflets, and conference interpretation with an instant Quote Request Modal.
- **Knowledge Hub (`/tai-lieu` & `/tai-lieu/[slug]`):** Category-filtered SEO articles with both quick preview modals and statically generated detail pages (`/tai-lieu/[slug]`) plus free PDF lead-capture CTAs.
- **Contact & Map (`/lien-he`):** 1-1 consultation form with automatic course pre-filling across pages and a click-to-load Google Maps facade (zero third-party cookies on initial load).

### 2. Multi-Skill Online Placement Test (`/test-trinh-do`)
- **Two Dedicated Exam Tracks:** *Medical English Assessment* and *B1–B2 VSTEP Mock Exam* with a live **15:00 countdown timer** and question status navigator.
- **Part 1 — Listening (3 Questions):** Built-in audio player powered by the **Web Speech API** with animated waveform feedback, native English voice selection, and a strict **2-play limit** per question.
- **Part 2 — Reading & Terminology (7 Questions):** Authentic clinical case notes, prescriptions, drug leaflets, and VSTEP academic reading items.
- **Part 3 — Writing (1 Essay Prompt):** Free-text editor with live word counter (50–120 words) submitted for instructor review.
- **Lead-Capture Result Gate & Detailed Report:** Requires candidate name, Zalo phone number, and study goal to unlock a skill-by-skill score report, answer explanations, expandable **Listening transcripts**, and personalized course recommendations.

### 3. Admin Dashboard & Mini-CRM (`/admin`)
- **Overview Tab:** Real-time KPI cards (total leads, test submissions, pending consultation ratio, active courses) and unified recent activity feed.
- **Test Results & Writing Grading Tab:** Inspect Listening/Reading scores, read full Writing submissions, record instructor feedback, update processing status, and open candidate Zalo directly.
- **Leads Management Tab:** Search by name/phone, filter and update consultation status inline, and **export filtered leads to Excel-compatible CSV** (UTF-8 with BOM for full Vietnamese support).
- **Courses & Schedule Manager Tab:** Edit tuition fees, schedules, and class statuses (*Đang tuyển sinh / Sắp đầy / Đã đủ học viên*) or add new classes — changes synchronize immediately to the public pages.

---

## Project Structure

```text
src/
├── app/
│   ├── layout.tsx                 # Global shell (Header, Footer, FloatingContact, Fonts, Metadata)
│   ├── page.tsx                   # Streamlined multi-section homepage
│   ├── khoa-hoc/page.tsx          # Courses catalog & roadmap comparison
│   ├── lich-khai-giang/page.tsx   # Class schedules & tuition promotions
│   ├── test-trinh-do/page.tsx     # 3-skill online placement test room
│   ├── bien-phien-dich/page.tsx   # Medical translation & interpretation services
│   ├── tai-lieu/
│   │   ├── page.tsx               # Filterable medical English & VSTEP articles
│   │   └── [slug]/page.tsx        # Statically generated SEO article pages
│   ├── lien-he/page.tsx           # Registration form, center info & map facade
│   └── admin/page.tsx             # Admin CRM & content management portal
├── components/
│   ├── admin/                     # AdminLogin, AdminDashboard & 4 management tabs
│   ├── exam/                      # ExamRoom, ListeningPlayer, ResultGateModal, ExamResultReport
│   ├── Header.tsx                 # Sticky multi-page navigation with active states & mobile drawer
│   ├── Footer.tsx                 # Brand contact details & Admin portal entry
│   └── ...                        # Modular page sections (Hero, Courses, Schedule, Resources, etc.)
└── lib/
    ├── site.ts                    # Brand config, navigation links & ENABLE_SEO_INDEXING toggle
    ├── courses.ts                 # Course definitions & session-by-session curricula
    ├── articles.ts                # Knowledge hub articles & static slug helpers
    ├── placementTest.ts           # 2 multi-skill exam sets (Listening, Reading, Writing)
    ├── registration.ts            # Cross-page course selection & SPA navigation helper
    └── storage.ts                 # Shared localStorage reactive store (leads, tests, courses, schedules)
```

---

## Getting Started Locally

### Prerequisites
- **Node.js** `v20+` and **npm** `v10+`

### Installation & Development

```bash
# 1. Clone the repository
git clone https://github.com/Dolloh2704/wiser-english.git
cd wiser-english

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Verification Scripts

```bash
# Type-check with TypeScript
npx tsc --noEmit

# Run ESLint
npm run lint

# Create an optimized production build
npm run build
```

---

## Performance & Accessibility Highlights

- **Image Optimization:** Configured AVIF/WebP delivery, 30-day CDN caching, responsive `sizes`, and `object-cover` aspect preservation via `next/image`.
- **Security Headers:** Configured `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and `Cross-Origin-Opener-Policy` in `next.config.ts`.
- **Zero Third-Party Cookies on Load:** Google Maps uses a click-to-load interactive facade to preserve Lighthouse Best Practices and Performance scores.
- **Accessibility:** WCAG AA color contrast ratios, semantic heading hierarchy, keyboard-accessible modals (`Escape` to close), and proper WAI-ARIA attributes.
