# Silvio.AI Personal Portfolio

<div align="center">
  <img src="public/icon.png" width="120" height="120" alt="Silvio.AI Logo" />
  <br />

[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Genkit](https://img.shields.io/badge/Genkit-AI-blue?style=for-the-badge)](https://firebase.google.com/docs/genkit)

**Data Scientist | AI Engineer | Informatics Engineering Undergraduate**  
*Transforming unstructured data into intelligent, production-ready systems.*

[Live Demo](https://silvio-ai-portfolio.vercel.app/) | [View Projects](https://github.com/viochris?tab=repositories) | [Contact Me](mailto:viochristian12@gmail.com)

</div>

---

## About The Project

**Silvio.AI** is a full-stack personal portfolio built by **Silvio Christian, Joe**, an Informatics Engineering undergraduate at **Dian Nuswantoro University** in Semarang, Indonesia (cumulative GPA `3.96/4.00` through the 6th semester). The site showcases hands-on engineering work across Data Science, Natural Language Processing (NLP), Vector, Graph, and Hybrid Retrieval-Augmented Generation (RAG), Autonomous AI Agents, automation pipelines, and production backend APIs.

Unlike a traditional static resume site, Silvio.AI is engineered to feel like a living technical laboratory. It prioritizes verifiable evidence, honest engineering trade-offs, and interactive exploration across every page. Visitors can inspect real system pipelines, review known limitations for each featured case study, filter credentials by issue month and year using a custom calendar popover, compare up to three GitHub repositories side by side, explore an interactive terminal and command palette, and chat directly with a live bilingual AI assistant connected through **Genkit** server flows to a FastAPI backend on Hugging Face Spaces.

Beyond showcasing code, this repository acts as a structured, auditable archive covering **65 cataloged projects**, **29 professional certifications**, **25 course badges**, **3 verified experience and event entries** (with nested committee verification), and **registered intellectual property (StuntiFy Copyright No. 001072491)**. The entire codebase is developed through an AI-first **Vibe Coding** workflow that pairs deliberate architectural design, real-world credential verification, and visual refinement with AI-assisted execution.

---

## Pages & Navigation Overview

| Route | Section | Purpose & Key Contents |
| :--- | :--- | :--- |
| `/` | Home | Hero section with interactive avatar toggle, StuntiFy copyright highlight, featured project cards, quick navigation links, and global theme controls |
| `/about` | Profile & Journey | Academic background at Dian Nuswantoro University, bulleted campus activities (`DNCC` and `SEMNASTI 2026`), dedicated **Experience & Mentorship** cards, interactive Technical Milestones carousel, focus areas, and GitHub commit activity chart |
| `/skills` | Capabilities & Credentials | Interactive role-fit profiles, custom SVG Skill Radar chart, tech stack breakdown, preview sections for **Certifications**, **Course Badges**, and **Experience & Events**, plus full **Verified Credentials** hub |
| `/projects` | Featured Case Studies | Six flagship projects with GitHub creation dates, problem and solution narratives, step-by-step architecture pipelines, **Known Limitations & Trade-offs** dialogs, interactive **RAG Architecture Comparison**, and StuntiFy IP spotlight |
| `/repository` | All Projects Explorer | Complete catalog of **65 repositories** with real-time search, category quick-filter pills, impact dropdown, **Live Demo Only** toggle, clickable tech-stack tags, side-by-side comparison for up to 3 projects, GitHub creation dates, and shared **Year & Month** calendar filter |
| `/contact` | Inquiries & FAQ | Validated contact form backed by Firebase Firestore (`contactMessages`), availability and collaboration FAQ, timezone details (WIB / UTC+7), and direct links to email and social profiles |

---

## Key Features

### 1. Verified Credentials Hub (`AllCredentialsPage.tsx`)
The credentials hub is designed to keep industry certifications, online coursework badges, and real-world experience clearly separated rather than lumped into a single flat list. Accessible from `/skills` via section-specific **Explore All** buttons, it remembers which section the user came from so clicking **Back to Skills** smoothly scrolls straight back to `#certifications-section`, `#badges-section`, or `#experience-section`.

- **Three structured tabs**:
  - **Certifications (29)**: Professional exams and multi-course specializations from **Oracle** (4), **IBM** (17), and **Dicoding** (8), accompanied by a highlighted spotlight banner for **StuntiFy Registered Copyright No. 001072491** (first published December 2025).
  - **Course Badges (25)**: Verified coursework and specialization badges issued via **Coursera / Credly** (23) and **IBM** (2), covering deep learning, transformers, LLMs, RAG, LangChain, statistics, reinforcement learning, and IBM Granite.
  - **Experience & Events (3)**: Practical internships, student organization leadership, and national technical seminars tagged by category (**Internship**, **Organization**, and **Seminar**) with distinct color-coded pills.
- **Two-row Search & Filter Bar**: Row 1 provides a full-width real-time search input matching titles and issuers. Row 2 cleanly aligns all dropdown filters in a responsive row: **Issuer** (scoped dynamically per tab), **Type** (shown on Experience & Events), **Date** (calendar picker), and **Credential Status** (`All Status`, `Verified Proof`, `Pending Proof`).
- **Non-modal Calendar Year & Month Filter (`DateFilterPopover.tsx`)**: Implemented with Radix `Popover` alongside `modal={false}` on all `DropdownMenu` controls so opening any filter never locks body scroll or shifts the scrollbar horizontally. Users first pick a year (`2024`, `2025`, `2026`), which activates a 4x3 month grid (`Jan` to `Dec`) highlighting months with matching entries and accurately supporting multi-month spans such as `March 2 - June 30, 2026` and `Jul 2024 - Aug 2025`.
- **Verified Dates & Expiration Windows**: Every record carries real issue dates retrieved directly from Oracle, Dicoding, Credly, Coursera, and Google Drive certificates, including `validUntil` expiration dates for Oracle and Dicoding credentials.
- **Nested Sub-Activity Verification**: Supports structured sub-activity blocks inside organization cards. For **DNCC**, the **DINACOM Competition 2025** committee certificate stays inside the DINACOM sub-section instead of pretending to represent the entire organization term, while the **Verified Proof** filter still recognizes nested `subActivity.verifyLink` values.
- **Consistent Card Alignment**: Cards on the Experience & Events tab use uniform title minimum heights (`md:min-h-[3.5rem]`), separated badge rows, flexible summaries (`flex-1`), and bottom-pinned verification footers (`mt-auto`) so neighboring cards always line up horizontally.
- **Custom SVG Issuer Marks (`IssuerLogo.tsx`)**: Inline vector icons built for **Oracle**, **IBM**, **Coursera**, **Dicoding**, **iCodeWave Community**, **HMTI UDINUS**, and **DNCC**.

### 2. Experience & Mentorship Timeline (`/about`)
On the **About** page, a dedicated **Experience & Mentorship** section sits between the **Education Roadmap** and **Technical Milestones** carousel. It highlights hands-on programs and leadership roles in depth without cluttering the degree entry.

- **iCodeWave Community (iOS Developer Intern, March 2 - June 30, 2026)**: Documents the guided study group and mentorship program on the iOS Developer pathway at iCodeWave Community, a Dian Nuswantoro University developer community and learning platform. The `iCodeWave Community` badge links directly to the official portal (`edulab.icodewave.web.id`), while the primary **View Certificate** button links to the verified completion certificate on Google Drive.
- **Dian Nuswantoro Computer Club / DNCC (Staff of Data Analyst Division, Jul 2024 - Aug 2025)**: Presents three core contribution bullets focused on data science work programs, Python data cleaning, preprocessing, and visualization, and weekly analytics discussions. Below those bullets, a nested **Event Committee** box highlights **DINACOM Competition 2025 (DINUSFEST 2025)** (`Jan 18 - Feb 14, 2025`), theme `"Together We Can Achieve The Extraordinary"`, for high school and vocational students hosted at Dian Nuswantoro University, Semarang, complete with its own **View Certificate** button.
- **Education Roadmap Activities**: Displays campus extracurriculars as a clean bullet list under the degree card, covering **Dian Nuswantoro Computer Club (DNCC, Jul 2024 - Aug 2025)** and **SEMNASTI 2026 Participant (HMTI UDINUS, Nov 28, 2026)**.

### 3. Featured Projects & Full Repository Explorer (`/projects` & `/repository`)
Project discovery is intentionally split between curated engineering storytelling on `/projects` and high-speed catalog filtering on `/repository`.

- **Featured Case Studies (`/projects`)**: Showcases six flagship builds (**InsightSQL**, **SpendSense**, **Resume Scanner API**, **InsightData**, **Auto-README Generator**, and **Botanica AI**) with verified GitHub creation dates (`Jan 2026` to `Nov 2026`), technology tags, problem and solution statements, numbered architecture pipelines, and honest **Known Limitations & Trade-offs** inside each modal dialog.
- **Interactive RAG Architecture Comparison (`/projects`)**: Lets visitors toggle between **Vector RAG** (ChromaDB Cloud), **Graph RAG** (Neo4j), and **Hybrid RAG** (Reciprocal Rank Fusion) to inspect storage design, retrieval mechanisms, token usage, and estimated cost breakdowns side by side.
- **Registered Intellectual Property Spotlight (`/projects`)**: Dedicated section presenting **StuntiFy** (`Copyright No. 001072491`, December 2025) with field validation context and direct links to the copyright certificate, GitHub repositories, and live API docs.
- **Full Repository Explorer (`/repository`)**: Catalogs **65 repositories** with real GitHub creation dates across all 63 GitHub-hosted repositories (the 2 Tableau Public dashboards do not have GitHub dates). Visitors can combine keyword search, **Category** quick-filter pills (`All`, `GenAI`, `Automation`, `Data Science`, `Vibe Coding`, `Backend`, `Analytics`, `Fun`), **Impact** filter, **Live Demo Only** toggle, clickable tech-stack tags, side-by-side comparison for up to 3 projects, and the shared **Year & Month** calendar picker (`DateFilterPopover`).

### 4. Neural Chatbot Assistant (`Chatbot.tsx` & Genkit)
An embedded RAG-powered AI assistant powered by **Genkit** server-side flows communicating with a FastAPI backend on Hugging Face Spaces.

- **Dynamic Engine Status Check**: Pings the remote endpoint and reports live state (active, checking, or waking up) so users always know whether the backend is ready.
- **Bilingual Experience**: Supports instant language switching between **English** and **Indonesian**.
- **Multi-Turn Conversation History**: Sends `[question, answer]` pairs so follow-up questions keep full context.
- **Server-Side Isolation**: Wraps external API calls in `chatWithAIAssistantFlow` (`ai.defineFlow`) with strict Zod input and output schemas.

### 5. Interactive Shell, Bootloader & Global Theme Engine
- **System Bootloader (`BootLoader.tsx`)**: Terminal-inspired BIOS loading sequence animated with **Framer Motion**, displaying `Release: 2026.01.18`, `Updated: 2026.12.19`, and staged resource loading progress.
- **Global Vibe Theme System (`NavigationContext.tsx`)**: Instant theme propagation across all pages using CSS custom properties persisted in `localStorage` across six palettes: **Neural Blue**, **Cyber Lime**, **Synth Purple**, **Volcanic Red**, **Amber Circuit**, and **Neon Rose**.
- **Skill Radar & Role Profiles (`/skills`)**: Custom SVG Radar Chart paired with interactive role-fit selectors mapping core stacks, relevant projects, and matching credentials.
- **Command Palette & Terminal Modal**: Keyboard-accessible navigation via `CommandPalette.tsx` and CLI-style exploration (`certs`, stats, navigation) via `TerminalModal.tsx`.
- **Seamless Tech Marquee & Avatar Toggle**: Infinite high-refresh CSS marquee featuring 25+ official tech icons, plus an interactive hero avatar toggle between photo and AI-styled portrait.
- **SEO & Metadata**: Root metadata, Open Graph assets, `manifest.ts`, `robots.ts`, `sitemap.ts`, and structured JSON-LD schema referencing **Dian Nuswantoro University**.

---

## Credentials & Repository Breakdown

### Verified Credentials by Tab & Issuer

| Tab | Issuer / Category | Count | Date Coverage |
| :--- | :--- | ---: | :--- |
| **Certifications (29)** | IBM (via Coursera) | 17 | Oct 2025 to May 2026 |
| **Certifications (29)** | Dicoding | 8 | Feb 2024 to Nov 2025 (valid 3 years) |
| **Certifications (29)** | Oracle | 4 | Oct 2025 to Nov 2025 (valid 2 years) |
| **Course Badges (25)** | Coursera (Credly & verify links) | 23 | Oct 2025 to May 2026 |
| **Course Badges (25)** | IBM (Granite badges on Credly) | 2 | Jul 2025 to Aug 2025 |
| **Experience & Events (3)** | iCodeWave Community (`Internship`) | 1 | Mar 2 to Jun 30, 2026 |
| **Experience & Events (3)** | HMTI UDINUS (`Seminar`) | 1 | Nov 28, 2026 |
| **Experience & Events (3)** | DNCC (`Organization` + `DINACOM 2025`) | 1 | Jul 2024 to Aug 2025 (event: Jan 18 to Feb 14, 2025) |

### Cataloged Repositories by Category & Impact (`65` Total)

| Category | Count | | Impact Level | Count |
| :--- | ---: | :--- | :--- | ---: |
| **GenAI** | 19 | | **High Impact** | 27 |
| **Automation** | 15 | | **Research Oriented** | 17 |
| **Data Science** | 14 | | **Production Ready** | 12 |
| **Vibe Coding** | 7 | | **Automation Pro** | 9 |
| **Backend** | 6 | | | |
| **Analytics** | 2 | | | |
| **Fun** | 2 | | | |

---

## Verified Experience, Events & IP Summary

| Entry | Organization / Issuer | Category | Period / Date | Proof |
| :--- | :--- | :--- | :--- | :--- |
| **iOS Developer Internship** | iCodeWave Community | Internship | Mar 2 - Jun 30, 2026 | [Certificate](https://drive.google.com/file/d/1AMKaqvlL1V95q14I7tzRHWwYb6Kxm2Xb/view?usp=sharing) |
| **SEMNASTI 2026: Techvolution - Building Smart Ecosystems with IoT and AI Innovation** | HMTI UDINUS | Seminar | Nov 28, 2026 | [Certificate (No. 236)](https://drive.google.com/file/d/1jAIxrd-S_ykybC3PbhFK0K3dxHAQ2iIH/view) |
| **Staff of Data Analyst Division** | Dian Nuswantoro Computer Club (DNCC) | Organization | Jul 2024 - Aug 2025 | Nested DINACOM proof below |
| **DINACOM Competition 2025 (DINUSFEST 2025)** | Dian Nuswantoro University | Event Committee | Jan 18 - Feb 14, 2025 | [Certificate](https://drive.google.com/file/d/1zk1m3CINQscU4X6OKoKXk-6i9UBxg4uo/view?usp=sharing) |
| **StuntiFy - Toddler Stunting Detection Application** | Registered Intellectual Property | Copyright (`001072491`) | Dec 2025 | [Copyright Certificate](https://drive.google.com/file/d/1Zsa2xKClU8iNys6snr1Kuuk8nJT2i_wn/view?usp=sharing) |

---

## Tech Stack

### Frontend & Core
- **Framework**: Next.js 15 (App Router with Turbopack for local development)
- **UI Library & Language**: React 19 and TypeScript
- **Styling**: Tailwind CSS with CSS custom properties for global vibe theming
- **Component Primitives**: Shadcn UI and Radix UI (`Dialog`, `DropdownMenu`, `Popover`, `Tabs`, `Tooltip`, `Carousel`, `Select`)
- **Motion & Icons**: Framer Motion, Tailwind Animate, Lucide React, and Simple Icons
- **Data Visualization**: Recharts (commit activity chart) and custom SVG charts/marks

### AI & Data Science
- **Orchestration**: Genkit AI (`genkit` server flows with Zod validation)
- **Models & Providers**: Google Gemini 2.5 Flash (via external FastAPI service)
- **Backend API**: Hugging Face Spaces (FastAPI / LangGraph)
- **Featured Domains**: Tabular ML, NLP, Vector/Graph/Hybrid RAG, LangGraph & CrewAI Agents, and MLOps

### Infrastructure & Database
- **Deployment**: Vercel (live site) and Firebase App Hosting (`apphosting.yaml`)
- **Database**: Firebase Firestore (write-only contact form persistence)
- **Auth & Diagnostics**: Firebase Auth (ready to enable) and custom `error-emitter.ts` for Firestore permission errors

---

## Architecture & Technical Design

### 1. AI Orchestration with Genkit
Server-side Genkit flows validate inputs and outputs with Zod and act as a clean boundary between the Next.js UI and the external Hugging Face FastAPI backend.

```typescript
const chatWithAIAssistantFlow = ai.defineFlow(
  {
    name: 'chatWithAIAssistantFlow',
    inputSchema: ChatWithAIAssistantInputSchema,
    outputSchema: ChatWithAIAssistantOutputSchema,
  },
  async ({ text, language, history }) => {
    const apiUrl = 'https://silvio0-silvio-portfolio-api.hf.space/assistant';
    const apiResponse = await fetch(apiUrl, { ... });
    return { answer: data.answer };
  }
);
```

### 2. Shared Date Parsing & Calendar Filtering (`DateFilterPopover.tsx`)
Both `/skills` (Verified Credentials) and `/repository` reuse `parseDateCoverage`, `matchesDateFilter`, and `<DateFilterPopover />` to keep behavior consistent and eliminate duplicate logic. The parser handles single dates (`Nov 28, 2026`), month-year labels (`Jan 2026`), and multi-month spans (`March 2 - June 30, 2026`, `Jul 2024 - Aug 2025`), matching every overlapping month accurately while keeping page scrolling completely unlocked.

### 3. Firebase Data Schema
Firestore stores incoming contact inquiries under strict write-only public security rules so submitted messages remain private.

| Collection | Document | Fields | Access |
| :--- | :--- | :--- | :--- |
| `contactMessages` | `{messageId}` | `name`, `email`, `subject`, `message`, `createdAt` | Create only |

### 4. Error Handling Architecture
A custom `error-emitter.ts` mechanism surfaces Firestore permission errors cleanly during development and troubleshooting without silently swallowing failures.

---

## Project Structure

```text
silvio-ai-portfolio/
├── public/                        # Static assets (icon.png, resume PDF, project previews)
├── src/
│   ├── ai/                        # Genkit flows and AI initialization
│   │   ├── flows/                 # chat-with-ai-assistant.ts
│   │   ├── genkit.ts              # Google AI plugin configuration
│   │   └── dev.ts                 # Genkit local dev entry point
│   ├── app/                       # Next.js 15 App Router routes
│   │   ├── about/                 # Education roadmap, Experience & Mentorship, milestones, metrics
│   │   ├── api/                   # Route handlers (github-stats, journal, resume)
│   │   ├── contact/               # Contact form, FAQ, and Firestore submission flow
│   │   ├── projects/              # Featured case studies, RAG comparison, IP spotlight
│   │   ├── repository/            # 65 searchable repositories with comparison & date filter
│   │   ├── skills/                # Radar chart, role profiles, credential previews & hub
│   │   ├── layout.tsx             # Root layout, SEO metadata, JSON-LD, Firebase provider
│   │   ├── manifest.ts            # Web app manifest
│   │   ├── robots.ts              # Robots directives
│   │   └── sitemap.ts             # XML sitemap generator
│   ├── components/                # Feature components & reusable UI
│   │   ├── ui/                    # Shadcn UI primitives (Button, Dialog, Popover, etc.)
│   │   ├── AllCredentialsPage.tsx # 3-tab credentials archive with 2-row filter bar
│   │   ├── BootLoader.tsx         # Terminal BIOS loading screen (Updated: 2026.12.19)
│   │   ├── Chatbot.tsx            # Interactive multilingual AI assistant UI
│   │   ├── CommandPalette.tsx     # Keyboard command navigation modal
│   │   ├── DateFilterPopover.tsx  # Shared non-modal Year & Month calendar filter
│   │   ├── IssuerLogo.tsx         # Custom SVG marks (Oracle, IBM, Coursera, Dicoding, iCodeWave, HMTI UDINUS, DNCC)
│   │   ├── TechMarquee.tsx        # Infinite looping tech stack strip
│   │   └── TerminalModal.tsx      # Interactive CLI modal
│   ├── context/                   # Navigation, credential tab, and global vibe theme context
│   ├── firebase/                  # Firebase SDK setup, hooks, and error emitter
│   ├── hooks/                     # Custom React hooks (useToast, useMobile)
│   └── lib/                       # Static data & utils (credentials-data.ts, repos-data.ts, github-stats.ts)
├── docs/                          # Supporting specifications (backend.json)
├── firestore.rules                # Firestore security rules
├── tailwind.config.ts             # Theme tokens and custom animations
└── package.json                   # Scripts and dependencies (Next.js 15, React 19, Genkit, Firebase)
```

---

## Highlighted Repositories

| Project Name | Category | Built | Key Tech |
| :--- | :--- | :--- | :--- |
| **InsightSQL (LangGraph Engine)** | GenAI | Jan 2026 | LangGraph, Gemini 2.5 Flash, Python, SQL |
| **InsightData (AI Analyst)** | GenAI | Jan 2026 | Pandas Agent, Gemini 2.5 Flash, Matplotlib |
| **Resume Scanner API** | Backend | Feb 2026 | FastAPI, SBERT, TF-IDF, Docker |
| **SpendSense (Financial AI)** | GenAI | Feb 2026 | Streamlit, LangChain, Gemini Vision, Pandas |
| **Auto-README Generator (CrewAI)** | GenAI | Mar 2026 | CrewAI, Gemini, Streamlit, nbformat |
| **Botanica AI (Plant Care Companion)** | GenAI | Nov 2026 | React 19, TypeScript, Express, Gemini Vision |

---

## Getting Started

### Prerequisites
- Node.js v18.x or later
- npm or yarn
- Google Generative AI API key (for local Genkit flows)
- Firebase project (for Firestore contact form persistence)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/viochris/silvio-ai-portfolio.git
   cd silvio-ai-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env` file in the project root:
   ```env
   GOOGLE_GENAI_API_KEY=your_api_key_here
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:9002` in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Next.js 15 with Turbopack on port `9002` |
| `npm run build` | Creates a production build (`NODE_ENV=production next build`) |
| `npm run start` | Runs the compiled production server |
| `npm run typecheck` | Runs TypeScript type checking (`tsc --noEmit`) |
| `npm run genkit:dev` | Launches the Genkit developer UI against `src/ai/dev.ts` |
| `npm run genkit:watch` | Runs Genkit in watch mode with `tsx` |

---

## Workflow Philosophy

1. **Research & Design**: Frame every problem mathematically and architecturally before writing implementation code.
2. **Architect & Build**: Deliver modular, type-safe components with clear boundaries between UI, orchestration, and data layers.
3. **Verify & Document**: Ground credentials, dates, and case-study limitations in real evidence rather than unverified claims.
4. **Deploy & Iterate**: Ship live, test across desktop and mobile viewports, and refine details based on real usage.

---

## Roadmap

- Add ESLint configuration tailored to Next.js 15 and React 19 rules.
- Keep `credentials-data.ts` and `repos-data.ts` synchronized as new certifications, seminars, and repositories are published.
- Expand live analytics and RAG evaluation benchmarks on `/projects`.

---

## Contact & Connect

Feel free to reach out for internships, freelance engineering contracts, collaborations, or technical discussions.

- **LinkedIn**: [Silvio Christian Joe](https://www.linkedin.com/in/silvio-christian-joe)
- **GitHub**: [@viochris](https://github.com/viochris)
- **Kaggle**: [@viochristian](https://www.kaggle.com/viochristian)
- **X (Twitter)**: [@SilvioCodes](https://x.com/SilvioCodes)
- **YouTube**: [@silviocodes](https://youtube.com/@silviocodes)
- **TikTok**: [@silvio.codes](https://www.tiktok.com/@silvio.codes?_r=1&_t=ZS-96drUPoz4zP)
- **Medium**: [@silviochristian](https://medium.com/@silviochristian)
- **Instagram**: [@silvio.codes](https://www.instagram.com/silvio.codes)
- **Email**: [viochristian12@gmail.com](mailto:viochristian12@gmail.com)

---

<div align="center">
  <p>Built by Silvio Christian, Joe</p>
</div>
