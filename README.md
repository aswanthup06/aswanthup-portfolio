# Aswanth UP — Portfolio

Personal portfolio website for **Aswanth UP**, a UI Developer focused on design-to-code implementation, React, and Next.js.

- **Live Site:** [https://aswanthup.online](https://aswanthup.online)
- **Repository:** [https://github.com/aswanthup06/aswanthup-portfolio](https://github.com/aswanthup06/aswanthup-portfolio)
- **Featured Product:** [Zenoway](https://www.zenoway.online)

---

## Screenshots

| Home | Zenoway Case Study |
| --- | --- |
| ![Portfolio Home](public/images/home/Home.webp) | ![Zenoway](public/images/projects/zenoway/zenoway-mock.webp) |

| Happy ERP | NVOCC | Doctor One |
| --- | --- | --- |
| ![Happy ERP](public/images/projects/happy-erp/happy-erp-hero.webp) | ![NVOCC](public/images/projects/nvocc/nvocc-hero.webp) | ![Doctor One](public/images/projects/doctor-one/dr1.webp) |

---

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI & Language:** React 19, TypeScript 5
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`), CSS custom properties
- **Animation & Scroll:** Framer Motion, Lenis
- **Icons:** Lucide React, React Icons
- **APIs & Services:** Google GenAI SDK (`@google/genai`), Resend
- **Analytics:** Vercel Analytics, Vercel Speed Insights, Microsoft Clarity

---

## Key Features

- **Multi-Theme & Corner-Radius System:** Five color themes (`obsidian` default dark, `emerald`, `blue`, `indigo`, `terracotta`) and two corner-radius presets (`rounded`, `small`) persisted in `localStorage`, with an inline pre-hydration script in `src/app/(site)/layout.tsx` to prevent theme flash.
- **Streaming AI Portfolio Assistant:** Interactive chat widget (`src/app/components/ChatWidget.tsx`) backed by `src/app/api/chat/route.ts` using `@google/genai` with NDJSON streaming, model fallback, conversation reset, and contextual contact-form actions.
- **Contact Modal & Email Delivery:** Client- and server-validated contact form (`src/app/components/ContactModal.tsx`, `src/app/api/contact/route.ts`) powered by Resend, with one-click email copy.
- **Structured Project Case Studies:** Dedicated routes under `src/app/(site)/projects/` covering four featured case studies (Zenoway, Happy ERP, NVOCC, Doctor One), four live client sites, and four design/brand system showcases.
- **SEO & Routing:** OpenGraph and Twitter metadata, dynamic `sitemap.ts` and `robots.ts`, and a permanent `/resume.pdf` redirect to `/Aswanth_UP_Resume.pdf` configured in `next.config.ts`.

---

## Responsive Design & Accessibility

- **Responsive Layouts:** Built with Tailwind CSS breakpoints across mobile, tablet, and desktop viewports, including a mobile navigation drawer in `Navbar.tsx`.
- **Accessibility Details:** Uses semantic landmarks (`<main id="main-content">`, `<nav>`, `<footer>`), `aria-label`, `aria-expanded`, `aria-haspopup`, `aria-invalid`, `role="dialog"`, and `role="listbox"` attributes, `Escape` key dismissal for menus and modals, and `useReducedMotion` support in `ChatWidget.tsx`.

---

## Implementation Decisions

- **Token-Driven Theming:** Color palettes and radii are defined in `src/app/globals.css` under `[data-theme]` and `[data-radius]` selectors and controlled via `ThemeContext.tsx`, allowing live theme switching without duplicating component styles.
- **Typed Content Layer:** Portfolio copy, experience timeline, testimonials, and project metadata live in typed modules under `src/app/data/` and `src/types/`.
- **Asset Caching:** `next.config.ts` sets `images: { unoptimized: true }` and configures `Cache-Control` headers for `/images/*` and `/videos/*`.

---

## Project Structure

```text
src/
├── app/
│   ├── (site)/              # App Router pages (Home, About, Projects, case studies)
│   ├── api/
│   │   ├── chat/route.ts    # Streaming Gemini chat endpoint
│   │   └── contact/route.ts # Resend contact form endpoint
│   ├── components/          # UI primitives, layout, home, about, and project components
│   ├── context/             # ThemeContext, ModalContext, ContactModalContext
│   ├── data/                # Typed site, about, projects, and testimonials data
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Animations, chat context, clipboard, metadata helpers
│   ├── globals.css          # Tailwind v4 setup and theme tokens
│   ├── robots.ts
│   └── sitemap.ts
└── types/                   # Shared TypeScript interfaces
```

---

## Local Development

### Prerequisites

- Node.js 20+
- npm

### Installation

```bash
git clone https://github.com/aswanthup06/aswanthup-portfolio.git
cd aswanthup-portfolio
npm install
```

### Environment Variables

Create a `.env.local` file in the project root. Both variables are optional for browsing static pages, but required for the respective API routes:

```env
RESEND_API_KEY=your_resend_api_key
GEMINI_API_KEY=your_gemini_api_key
```

> `src/app/api/chat/route.ts` also accepts `GOOGLE_API_KEY` as an alternative to `GEMINI_API_KEY`. Never commit `.env.local` to version control.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server at `http://localhost:3000` |
| `npm run build` | Create a production build |
| `npm start` | Start the production server |
| `npm run lint` | Run ESLint |

The main landing page entry point is `src/app/(site)/page.tsx`.

---

## Deployment

Configured for deployment on **Vercel**. Add `RESEND_API_KEY` and `GEMINI_API_KEY` in the Vercel project environment settings before deploying.

---

## Contact

- **Portfolio:** [https://aswanthup.online](https://aswanthup.online)
- **GitHub:** [https://github.com/aswanthup06](https://github.com/aswanthup06)
- **LinkedIn:** [https://www.linkedin.com/in/aswanthup/](https://www.linkedin.com/in/aswanthup/)
- **Email:** [aswanthup06@gmail.com](mailto:aswanthup06@gmail.com)
