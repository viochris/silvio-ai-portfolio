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

**Silvio.AI** is a full-stack personal portfolio built by **Silvio Christian, Joe** (Informatics Engineering undergraduate at **Dian Nuswantoro University**, Semarang, Indonesia, GPA `3.96/4.00`) to showcase practical work across Data Science, Natural Language Processing (NLP), Retrieval-Augmented Generation (RAG), Autonomous AI Agents, and production backend engineering. Designed with a dark cyberpunk-inspired aesthetic, the site emphasizes verifiable proof, transparent engineering trade-offs, and interactive exploration rather than static marketing copy.

Beyond presenting featured case studies, Silvio.AI serves as a structured archive for **63 cataloged GitHub repositories**, **29 professional certifications**, **25 course badges**, **registered intellectual property (StuntiFy Copyright No. 001072491)**, and **verified internships, organization leadership, and technical seminar participation**. It integrates **Genkit** server-side flows to connect directly with a live FastAPI assistant backend hosted on Hugging Face Spaces, alongside **Firebase Firestore** for contact submissions and a custom theme engine propagated through React context and CSS variables.

This project was developed through an AI-first **Vibe Coding** workflow, pairing deliberate human architectural decisions, real credential verification, and iterative UI refinement with AI-assisted implementation.

---

## Pages & Navigation Overview

| Route | Purpose | Key Highlights |
| :--- | :--- | :--- |
| `/` | Home | Hero section, interactive avatar toggle, StuntiFy copyright highlight, featured showcase, and global navigation |
| `/about` | Profile & Journey | Education roadmap at Dian Nuswantoro University (with bulleted activities), **Experience & Mentorship** cards, Technical Milestones carousel, focus areas, and GitHub commit activity chart |
| `/skills` | Capabilities & Archive | Interactive role-fit profiles, custom SVG Skill Radar chart, tech stack breakdown, preview sections for **Certifications**, **Course Badges**, and **Experience & Events**, plus full **Verified Credentials** hub |
| `/projects` | Featured Case Studies | 6 production case studies with GitHub creation dates, system architecture pipelines, known limitations and trade-offs, RAG architecture comparison, and StuntiFy IP spotlight |
| `/repository` | All Projects Archive | 63 cataloged repositories with search, category quick-filter pills, impact filter, Live Demo toggle, clickable tech-tag filters, side-by-side comparison (up to 3 repos), and **Year & Month** calendar filter |
| `/contact` | Inquiries & FAQ | Contact form backed by Firestore (`contactMessages`), FAQ section, availability details, and direct social/email links |

---

## Key Features

### 1. Verified Credentials Hub (`AllCredentialsPage.tsx`)
The portfolio ships a dedicated, searchable, and filterable credentials hub accessible from `/skills` that cleanly separates industry exams, online coursework badges, and real-world experience so each achievement carries appropriate context.

- **Three structured tabs**:
  - **Certifications (29)**: Professional and specialization credentials from **Oracle** (`AI Vector Search`, `Generative AI`, `AI Foundations`, `Data Science`), **IBM**, and **Dicoding**, plus a dedicated spotlight banner for **StuntiFy Registered Copyright No. 001072491** (published December 2025).
  - **Course Badges (25)**: Coursework and specialization badges verified on **Credly** and **Coursera**, spanning deep learning, transformers, LLMs, RAG, LangChain, statistics, and IBM Granite.
  - **Experience & Events (3)**: Practical internships, student organization roles, and national seminars tagged by category (**Internship**, **Organization**, and **Seminar**) with custom color-coded badges.
- **Two-row Search & Filter Bar**: Row 1 houses a full-width real-time search input across titles and issuers, while Row 2 groups all filter dropdowns cleanly together (**Issuer**, **Type** when viewing Experience & Events, **Date**, and **Proof Status**).
- **Non-modal Calendar Year & Month Filter (`DateFilterPopover.tsx`)**: Built on Radix `Popover` (with `modal={false}` applied across filter menus to eliminate scrollbar shift and layout jitter on desktop). Selecting a year (`2024`, `2025`, `2026`) enables a 4x3 month grid (`Jan` to `Dec`) that highlights months containing matching records and accurately handles multi-month date ranges such as `March 2 - June 30, 2026` or `Jul 2024 - Aug 2025`.
- **Verified Dates & Validity Windows**: Displays real issue dates fetched directly from Oracle, Dicoding, Credly, Coursera, and Google Drive certificates, including `validUntil` expiration windows for Oracle and Dicoding certifications.
- **Nested Sub-Activity Verification**: Supports sub-activity blocks inside organization cards so event-specific certificates (such as **DINACOM Competition 2025** under **DNCC**) keep their **Verify Credential** link inside the exact sub-section they certify, while still being recognized by the `Verified Proof` filter.
- **Custom SVG Issuer Marks (`IssuerLogo.tsx`)**: Crisp inline SVG brand marks for **Oracle**, **IBM**, **Coursera**, **Dicoding**, **iCodeWave Community**, **HMTI UDINUS**, and **DNCC**.

### 2. Experience & Mentorship Timeline (`/about`)
The **About** page features a dedicated **Experience & Mentorship** section between the **Education Roadmap** and **Technical Milestones** carousel, giving recruiters immediate visibility into practical engineering programs and leadership roles without duplicating them inside the degree entry.

- **iCodeWave Community (iOS Developer Intern, March 2 - June 30, 2026)**: Details the guided study group and mentorship program on the iOS Developer pathway at iCodeWave Community (a Dian Nuswantoro University developer community and learning platform), linking directly to both the official platform (`edulab.icodewave.web.id`) and the completion certificate on Google Drive.
- **Dian Nuswantoro Computer Club / DNCC (Staff of Data Analyst Division, Jul 2024 - Aug 2025)**: Documents data science and Python analytics division work alongside a nested **Event Committee** highlight box for **DINACOM Competition 2025 (DINUSFEST 2025)** (`Jan 18 - Feb 14, 2025`), theme `"Together We Can Achieve The Extraordinary"`, complete with its dedicated committee certificate link.
- **Education Roadmap Activities**: Formats UDINUS extracurricular activities as a concise bullet list covering **DNCC** (`Jul 2024 - Aug 2025`) and **SEMNASTI 2026 Participant** (`HMTI UDINUS`, `Nov 28, 2026`).

### 3. Projects Showcase & Full Repository Archive (`/projects` & `/repository`)
Project discovery is intentionally split into two complementary experiences: a curated narrative showcase on `/projects` and a fast, filter-heavy catalog on `/repository`.

- **Featured Case Studies (`/projects`)**: Six flagship projects (**InsightSQL**, **SpendSense**, **Resume Scanner API**, **InsightData**, **Auto-README Generator**, and **Botanica AI**) presented with real GitHub creation dates (`Jan 2026` to `Nov 2026`), problem/solution breakdowns, step-by-step architecture pipelines, and explicit **Known Limitations & Trade-offs** dialogs.
- **RAG Architecture Comparison (`/projects`)**: Interactive switcher comparing **Vector RAG** (ChromaDB Cloud), **Graph RAG** (Neo4j), and **Hybrid RAG** (Reciprocal Rank Fusion) with token usage and cost metrics.
- **Full Repository Explorer (`/repository`)**: Catalogs **63 repositories** with verified GitHub creation month and year displayed on every card, combined with instant search, **Category** quick-filter pills, **Impact** filter, **Live Demo Only** toggle, clickable tech-stack tags, side-by-side comparison for up to 3 projects, and the shared **Year & Month** calendar picker (`DateFilterPopover`).

### 4. Neural Chatbot Assistant (`Chatbot.tsx` & Genkit)
An interactive RAG-powered assistant integrated into the portfolio via **Genkit** server flows calling a FastAPI backend hosted on Hugging Face Spaces.

- **Dynamic Engine Status**: Pings the external API to report live availability (active, checking, or waking up).
- **Bilingual Support**: Switchable conversation language between **English** and **Indonesian**.
- **Multi-Turn Context**: Preserves conversation history as `[question, answer]` pairs for coherent follow-up reasoning.
- **Server-Side Security**: Encapsulates upstream API requests inside `chatWithAIAssistantFlow` (`ai.defineFlow`) so backend handling stays cleanly separated from client components.

### 5. Immersive UI, Bootloader & Theme System
- **System Bootloader (`BootLoader.tsx`)**: Terminal-style BIOS initialization sequence built with **Framer Motion**, displaying release metadata (`Release: 2026.01.18`, `Updated: 2026.12.19`) and resource loading progress.
- **Global Vibe Theme System (`NavigationContext.tsx`)**: Switches the entire color system instantly via CSS variables across six high-contrast themes: **Neural Blue**, **Cyber Lime**, **Synth Purple**, **Volcanic Red**, **Amber Circuit**, and **Neon Rose**.
- **Skill Radar & Tech Marquee**: Custom SVG radar chart for multi-domain proficiency mapping, interactive role-fit selector on `/skills`, and a gapless infinite tech-stack marquee with 25+ icons.
- **Interactive Navigation Tools**: Includes a **Command Palette** (`CommandPalette.tsx`), interactive **Terminal Modal** (`TerminalModal.tsx`), section-aware **Back to Skills** scrolling (`#certifications-section`, `#badges-section`, `#experience-section`), and an interactive hero avatar toggle.

---

## Verified Experience, Events & IP Summary

| Entry | Organization / Issuer | Category | Period / Date | Proof |
| :--- | :--- | :--- | :--- | :--- |
| **iOS Developer Internship** | iCodeWave Community | Internship | Mar 2 - Jun 30, 2026 | [Certificate](https://drive.google.com/file/d/1AMKaqvlL1V95q14I7tzRHWwYb6Kxm2Xb/view?usp=sharing) |
| **SEMNASTI 2026: Techvolution - Building Smart Ecosystems with IoT and AI Innovation** | HMTI UDINUS | Seminar | Nov 28, 2026 | [Certificate (No. 236)](https://drive.google.com/file/d/1jAIxrd-S_ykybC3PbhFK0K3dxHAQ2iIH/view) |
| **Staff of Data Analyst Division** | Dian Nuswantoro Computer Club (DNCC) | Organization | Jul 2024 - Aug 2025 | Nested DINACOM proof below |
| **DINACOM Competition 2025 (DINUSFEST 2025)** | Dian Nuswantoro University | Event Committee | Jan 18 - Feb 14, 2025 | [Certificate](https://drive.google.com/file/d/1zk1m3CINQscU4X6OKoKXk-6i9UBxg4uo/view?usp=sharing) |
| **StuntiFy — Toddler Stunting Detection Application** | Registered Intellectual Property | Copyright (`001072491`) | Dec 2025 | [Copyright Certificate](https://drive.google.com/file/d/1Zsa2xKClU8iNys6snr1Kuuk8nJT2i_wn/view?usp=sharing) |

---

## Tech Stack

### Frontend & Core
- **Framework**: Next.js 15 (App Router with Turbopack in dev)
- **Library & Language**: React 19 & TypeScript
- **Styling**: Tailwind CSS & CSS custom properties for global vibe theming
- **UI Primitives**: Shadcn UI & Radix UI (`Dialog`, `DropdownMenu`, `Popover`, `Tabs`, `Tooltip`, etc.)
- **Animations**: Framer Motion & Tailwind Animate
- **Icons & Charts**: Lucide React, Simple Icons, Recharts, and custom SVG charts/logos

### AI & Data Science
- **Orchestration**: Genkit AI (`genkit` server flows with Zod schemas)
- **LLM Integration**: Google Gemini 2.5 Flash (via external FastAPI backend)
- **External Backend**: Hugging Face Spaces (FastAPI / LangGraph)
- **Core AI Domains**: Tabular ML, NLP, Vector/Graph/Hybrid RAG, LangGraph & CrewAI Agents, and MLOps

### Infrastructure & Database
- **Hosting**: Vercel (live deployment) & Firebase App Hosting config
- **Database**: Firebase Firestore (contact form submissions)
- **Auth & Error Handling**: Firebase Auth (provider-ready) & custom `error-emitter.ts` for Firestore permission diagnostics

---

## Architecture & Technical Design

### 1. AI Orchestration with Genkit
The portfolio uses Genkit server-side flows to validate inputs/outputs with Zod and proxy assistant requests securely to the Hugging Face Spaces FastAPI backend.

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
Instead of duplicating date logic across pages, both `/skills` (Verified Credentials) and `/repository` reuse `parseDateCoverage`, `matchesDateFilter`, and `<DateFilterPopover />`. It parses single dates (`Nov 28, 2026`), month-year labels (`Jan 2026`), and multi-month spans (`March 2 - June 30, 2026` or `Jul 2024 - Aug 2025`) so filtering by a specific month accurately matches every overlapping record without locking page scroll.

### 3. Firebase Data Schema
Firestore is configured with write-only public access for contact inquiries to keep submitted messages private.

| Collection | Document | Fields | Access |
| :--- | :--- | :--- | :--- |
| `contactMessages` | `{messageId}` | `name`, `email`, `subject`, `message`, `createdAt` | Create only |

### 4. Error Handling Architecture
A dedicated `error-emitter.ts` utility captures and surfaces Firestore permission errors transparently during development and maintenance.

---

## Project Structure

```text
silvio-ai-portfolio/
├── public/                        # Static assets (icon.png, resume PDF, project previews)
├── src/
│   ├── ai/                        # Genkit flows and AI configuration
│   │   ├── flows/                 # chat-with-ai-assistant.ts
│   │   ├── genkit.ts              # Genkit initialization with Google AI plugin
│   │   └── dev.ts                 # Genkit dev server entry
│   ├── app/                       # Next.js 15 App Router pages
│   │   ├── about/                 # Education roadmap, Experience & Mentorship, milestones, metrics
│   │   ├── api/                   # Route handlers (github-stats, journal, resume)
│   │   ├── contact/               # Contact form, FAQ, and Firestore submission flow
│   │   ├── projects/              # Featured case studies, RAG comparison, IP spotlight
│   │   ├── repository/            # 63 searchable repositories with comparison & date filter
│   │   ├── skills/                # Radar chart, role profiles, credential previews & hub
│   │   └── layout.tsx             # Root layout, SEO metadata, JSON-LD, Firebase provider
│   ├── components/                # Reusable UI & feature modules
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
├── tailwind.config.ts             # Custom theme tokens and animations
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
- Google Generative AI API key (for Genkit local testing)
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

4. **Run the development server (port 9002):**
   ```bash
   npm run dev
   ```

5. **Run TypeScript type checking:**
   ```bash
   npm run typecheck
   ```

6. **Start Genkit Dev UI (optional):**
   ```bash
   npm run genkit:dev
   ```

---

## Workflow Philosophy

1. **Research & Design**: Break down each problem mathematically and architecturally before writing code.
2. **Architect & Build**: Deliver modular, type-safe pipelines with clear separation between UI, orchestration, and data layers.
3. **Verify & Document**: Ground credentials, dates, and case-study limitations in real evidence rather than unverified claims.
4. **Deploy & Iterate**: Ship live, measure performance, and refine details continuously based on real usage.

---

## Contact & Connect

Feel free to reach out for internships, collaborations, engineering contracts, or technical discussions.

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
