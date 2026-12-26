<div align="center">

# Silvio.AI: Interactive AI & Data Science Portfolio

**A full-stack portfolio built with Next.js 15, React 19, TypeScript, Tailwind CSS, Genkit, and Firebase: explore 72 cataloged projects (70 GitHub repositories + 2 Tableau Public dashboards), 6 flagship case studies with RAG architecture comparisons, 57 verified credentials across 3 structured tabs (29 certifications, 25 course badges, 3 experience and event entries), non-modal Year & Month calendar filters, a bilingual AI chatbot backed by Hugging Face Spaces, an interactive terminal, and 6 global vibe themes.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-silvio--ai--portfolio.vercel.app-0F766E?style=for-the-badge&logo=vercel&logoColor=white)](https://silvio-ai-portfolio.vercel.app/)
[![GitHub Repo](https://img.shields.io/badge/GitHub-viochris%2Fsilvio--ai--portfolio-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/viochris/silvio-ai-portfolio)
[![Next.js](https://img.shields.io/badge/Next.js%2015-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Genkit](https://img.shields.io/badge/Genkit-AI%20Flows-7C3AED?style=for-the-badge)](https://firebase.google.com/docs/genkit)

<br />

<img src="img/01-hero-home.png" alt="Silvio.AI Full-HD home view featuring Silvio Christian, Joe hero section, stats, and technical domains" width="860" />

<sub>Full-HD (`1920x1080`) hero view: interactive avatar toggle, live stats (`72` projects, `29+` certifications, `7+` GenAI agents), global theme switcher, command palette, terminal shortcut, and technical domains.</sub>

<br />

**[Live Demo](https://silvio-ai-portfolio.vercel.app/)** · **[Overview](#overview)** · **[Features](#features)** · **[AI Assistant](#neural-chatbot-assistant-and-genkit-backend)** · **[SEO & AI Indexing](#seo-and-ai-search-indexing)** · **[Screenshots](#screenshots)** · **[How It Works](#how-it-works)** · **[Getting Started](#getting-started)** · **[Troubleshooting](#troubleshooting)**

</div>

---

## Important Notes

* **External AI backend cold starts.** The portfolio chatbot calls a live FastAPI backend hosted on Hugging Face Spaces through a **Genkit** server-side flow (`chatWithAIAssistantFlow`). Free-tier spaces may take a few seconds to wake up after inactivity, and the UI surfaces live engine status (`active`, `checking`, or `waking up`).
* **Firestore write-only contact form.** Messages submitted on `/contact` are stored in the `contactMessages` collection under strict create-only public rules in `firestore.rules`. Public reads are blocked so visitor inquiries remain private.
* **Client-side preferences.** The selected global vibe theme is persisted locally in your browser's `localStorage` under `silvio_vibe_v2`, so theme changes survive page reloads without requiring authentication.
* **Local vs. deployed GitHub dates.** GitHub creation dates on `/repository` (70 GitHub-hosted repositories) and `/projects` (6 featured case studies) are stored directly in `src/lib/repos-data.ts` and `src/app/projects/page.tsx` for fast, deterministic filtering with zero rate-limit delays. Two Tableau Public dashboards do not have GitHub dates.

---

## Table of Contents

1. [Overview](#overview)
2. [Design Goals](#design-goals)
3. [Pages and Navigation Overview](#pages-and-navigation-overview)
4. [Features](#features)
5. [Neural Chatbot Assistant and Genkit Backend](#neural-chatbot-assistant-and-genkit-backend)
6. [SEO and AI Search Indexing](#seo-and-ai-search-indexing)
7. [Screenshots](#screenshots)
8. [How It Works](#how-it-works)
9. [Verified Credentials, Experience, and Repository Breakdown](#verified-credentials-experience-and-repository-breakdown)
10. [Tech Stack](#tech-stack)
11. [Project Structure](#project-structure)
12. [Getting Started](#getting-started)
13. [Configuration and Scripts](#configuration-and-scripts)
14. [Production Build and Deployment](#production-build-and-deployment)
15. [Design Challenges and Solutions](#design-challenges-and-solutions)
16. [Known Limitations](#known-limitations)
17. [Roadmap](#roadmap)
18. [Troubleshooting](#troubleshooting)
19. [Contributing](#contributing)
20. [Contact and Connect](#contact-and-connect)

---

## Overview

**Silvio.AI** is the personal portfolio and living technical archive of **Silvio Christian, Joe**, an Informatics Engineering undergraduate at **Dian Nuswantoro University** in Semarang, Indonesia (cumulative GPA `3.96/4.00` through the 6th semester, expected academic completion in `March 2027` with final thesis defense in `Feb - Mar 2027`). The site showcases hands-on work spanning Data Science, Tabular Machine Learning, Natural Language Processing (NLP), Vector, Graph, and Hybrid Retrieval-Augmented Generation (RAG), Autonomous AI Agents, automation workflows, and production backend APIs.

At a glance:

| Aspect | Details |
| :--- | :--- |
| **Type** | Full-stack interactive AI & Data Science portfolio (`Next.js 15` App Router) |
| **Live URL** | [silvio-ai-portfolio.vercel.app](https://silvio-ai-portfolio.vercel.app/) |
| **Cataloged Projects** | **72** total entries (`70` GitHub repositories with creation dates + `2` Tableau Public dashboards) |
| **Featured Case Studies** | **6** flagship builds with architecture pipelines, limitations, and live demos |
| **Verified Credentials** | **57** total (`29` Certifications, `25` Course Badges, `3` Experience & Events) + **StuntiFy Copyright `001072491`** |
| **AI Assistant** | Bilingual (English / Indonesian) RAG assistant orchestrated with **Genkit** and Hugging Face Spaces |
| **Theme Engine** | **6** global themes (`blue`, `lime`, `purple`, `red`, `amber`, `rose`) persisted in `localStorage` |
| **AI Search Readiness** | Dedicated `public/llms.txt`, `public/llms-full.txt`, dynamic `sitemap.ts`, and AI-crawler-friendly `robots.ts` |
| **Build Metadata** | `Release: 2026.01.18` · `Updated: 2026.12.26` |

---

## Design Goals

| Goal | How Silvio.AI achieves it |
| :--- | :--- |
| **Evidence over buzzwords** | Every certification, badge, internship, seminar, committee role, and copyright links directly to its real verification page or Google Drive certificate, complete with issue and validity dates. |
| **Transparent engineering** | Featured case studies explicitly document **Known Limitations & Trade-offs** alongside architecture pipelines and RAG token/cost benchmarks. |
| **Frictionless filtering** | Both `/skills` (Verified Credentials) and `/repository` reuse a non-modal **Year & Month** calendar picker (`DateFilterPopover`) and `modal={false}` dropdowns so opening filters never locks scrolling or shifts the layout. |
| **Honest hierarchy** | Certifications, online course badges, internships, seminars, and student organization committees are separated cleanly, with nested sub-activity proof (`DINACOM 2025` inside `DNCC`). |
| **Discoverable by humans and AI** | Combines structured Next.js metadata, Open Graph cards, JSON-LD schema, `sitemap.xml`, `robots.txt`, and curated `llms.txt` / `llms-full.txt` knowledge bases. |

---

## Pages and Navigation Overview

| Route | Section | Purpose & Key Contents |
| :--- | :--- | :--- |
| `/` | Home | Hero section with interactive avatar toggle, live stats (`72` projects, `29+` certifications, `7+` GenAI agents), StuntiFy copyright highlight, and technical domains |
| `/about` | Profile & Journey | Education roadmap at Dian Nuswantoro University (with bulleted activities), dedicated **Experience & Mentorship** cards, Technical Milestones carousel, focus areas, peer-reviewed JIPI journal entry (`Dec 2026`), and GitHub commit chart |
| `/skills` | Capabilities & Archive | Interactive role-fit profiles, custom SVG Skill Radar chart, proficiency breakdown, preview sections for **Certifications**, **Course Badges**, and **Experience & Events**, plus full **Verified Credentials** hub |
| `/projects` | Featured Case Studies | 6 flagship builds with GitHub creation dates, architecture pipelines, known limitations dialogs, interactive **RAG Architecture Comparison**, and StuntiFy IP spotlight |
| `/repository` | All Projects Explorer | Complete catalog of **72 projects** with title search, category quick-filter pills, impact dropdown, **Live Demo Only** toggle, clickable tech-tag filters, side-by-side comparison (up to 3 projects), GitHub creation dates, and **Year & Month** calendar filter |
| `/contact` | Inquiries & FAQ | Validated contact form backed by Firebase Firestore (`contactMessages`), availability FAQ, WIB/UTC+7 timezone details, and direct social/email channels |

---

## Features

### 1. Verified Credentials Hub (`AllCredentialsPage.tsx`)

* **Three clearly separated tabs**:
  * **Certifications (29)**: Industry and specialization credentials from **Oracle** (4), **IBM** (17), and **Dicoding** (8), accompanied by a dedicated **StuntiFy Registered Copyright No. `001072491`** spotlight banner.
  * **Course Badges (25)**: Coursework and specialization badges verified on **Coursera / Credly** (23) and **IBM** (2), covering Deep Learning, PyTorch, Keras, Transformers, LLM fine-tuning, RAG with LangChain, Statistics, and IBM Granite.
  * **Experience & Events (3)**: Internships, national seminars, and student organization leadership tagged by category (**Internship**, **Seminar**, and **Organization**) with color-coded badges.
* **Two-row Search & Filter Bar**: Row 1 houses a full-width search input across titles and issuers; Row 2 aligns all dropdown filters cleanly (**Issuer** scoped per tab, **Type** on Experience & Events, **Date** calendar picker, and **Credential Status**).
* **Non-modal Calendar Year & Month Picker (`DateFilterPopover.tsx`)**: Pick a year (`2024`, `2025`, `2026`), then select any month in a 4x3 grid (`Jan` to `Dec`) that highlights months with matching records and accurately matches multi-month spans like `March 2 - June 30, 2026` and `Jul 2024 - Aug 2025`.
* **Nested Sub-Activity Verification**: Event-specific certificates (such as **DINACOM Competition 2025** inside **DNCC**) keep their **Verify Credential** link inside the sub-activity box they certify while remaining discoverable under the `Verified Proof` filter.
* **Section-Aware Back Navigation**: Returning to `/skills` from the credentials hub smoothly scrolls right back to `#certifications-section`, `#badges-section`, or `#experience-section`.
* **Custom SVG Issuer Marks (`IssuerLogo.tsx`)**: Inline vector icons for **Oracle**, **IBM**, **Coursera**, **Dicoding**, **iCodeWave Community**, **HMTI UDINUS**, and **DNCC**.

### 2. Experience & Mentorship Timeline (`/about`)

* **iCodeWave Community (`iOS Developer Intern`, `March 2 - June 30, 2026`)**: Details the guided study group and mentorship program on the iOS Developer pathway at iCodeWave Community (a Dian Nuswantoro University developer community and learning platform), highlighting collaboration on **SpendSense** (an iOS personal finance prototype) and serving on the organizing committee for the **Mini Academy Series Batch 2** community session, with links to both `edulab.icodewave.web.id` and the Google Drive completion certificate.
* **Dian Nuswantoro Computer Club / DNCC (`Staff of Data Analyst Division`, `Jul 2024 - Aug 2025`)**: Highlights data science work programs, Python preprocessing and visualization, weekly analytics discussions, teaching beginner Data division participants across 4 sessions in **BTNG** (basic data exploration, EDA, and ML fundamentals), and handling Public Relations and Media Partnerships for **Techverse 2025** (Jun 2025), with a nested **Event Division Committee** box for **DINACOM Competition 2025 (DINUSFEST 2025)** (`Jan 18 - Feb 14, 2025`, theme `"Together We Can Achieve The Extraordinary"`) and its dedicated committee certificate.
* **Education Roadmap Activities**: Clean bullet list under the Dian Nuswantoro University card listing **DNCC (`Jul 2024 - Aug 2025`)** and **SEMNASTI 2026 Participant (`HMTI UDINUS`, `Nov 28, 2026`)**.

### 3. Featured Projects & Full Repository Explorer (`/projects` & `/repository`)

* **6 Featured Case Studies (`/projects`)**: **InsightSQL (LangGraph Engine)**, **SpendSense (Financial AI)**, **Resume Scanner API**, **InsightData (AI Analyst)**, **Auto-README Generator (CrewAI)**, and **Botanica AI (Plant Care Companion)** with verified GitHub creation dates (`Jan 2026` to `Nov 2026`), architecture pipelines, and explicit **Known Limitations & Trade-offs**.
* **Interactive RAG Architecture Comparison (`/projects`)**: Compare **Vector RAG** (ChromaDB Cloud), **Graph RAG** (Neo4j), and **Hybrid RAG** (Reciprocal Rank Fusion) across storage, retrieval mechanics, token counts, and estimated costs.
* **Full Repository Explorer (`/repository`)**: Browse all **72** entries with real GitHub creation dates aligned neatly beside the `</>` icon on all **70** GitHub-hosted repositories (keeping wide badges like `COPYRIGHT #001072491` on a single clean row). Includes title search, category pills, impact dropdown, **Live Demo Only** toggle (`42` live demos / API docs / Kaggle links), clickable tech-tag filters, side-by-side comparison for up to 3 projects, and the shared **Year & Month** calendar picker.

### 4. Interactive Shell, Bootloader & Global Theme Engine

* **System Bootloader (`BootLoader.tsx`)**: Terminal-style BIOS loading sequence animated with **Framer Motion** showing `Release: 2026.01.18` and `Updated: 2026.12.26`.
* **Global Vibe Theme System (`NavigationContext.tsx`)**: Instant theme switching across **Neural Blue**, **Cyber Lime**, **Synth Purple**, **Volcanic Red**, **Amber Circuit**, and **Neon Rose** stored in `localStorage`.
* **Skill Radar & Role Profiles (`/skills`)**: Custom SVG Radar Chart paired with domain proficiency bars and role-fit selectors.
* **Command Palette & Terminal Modal**: Keyboard search/navigation (`Ctrl K` / `CommandPalette.tsx`) and interactive CLI exploration (`TerminalModal.tsx`).
* **Seamless Tech Marquee & Hero Avatar Toggle**: Infinite-loop tech icon strip and interactive portrait toggle on the home page.

---

## Neural Chatbot Assistant and Genkit Backend

The portfolio embeds a live RAG assistant (`Chatbot.tsx`) connected to a FastAPI backend on Hugging Face Spaces via a server-side **Genkit** flow (`src/ai/flows/chat-with-ai-assistant.ts`).

```mermaid
flowchart TD
    A[User opens Silvio.AI Assistant] --> B[Select English or Indonesian]
    B --> C[Send message with conversation history]
    C --> D[Genkit server flow chatWithAIAssistantFlow]
    D --> E[POST to Hugging Face Spaces FastAPI backend]
    E -->|200 OK| F[Return structured answer JSON]
    E -->|Cold start / Error| G[Surface live status or retry state]
    F --> H[Append turn to chat history]
```

* **Server-side isolation**: Keeps upstream API calls inside `ai.defineFlow` with Zod input/output validation.
* **Bilingual responses**: Instant switching between **English** and **Indonesian**.
* **Multi-turn memory**: Preserves `[question, answer]` history pairs for coherent follow-ups.

---

## SEO and AI Search Indexing

Silvio.AI is configured for both classic search engines and modern AI answer engines (GEO / LLM crawlers):

* **`public/llms.txt` & `public/llms-full.txt`**: Machine-readable portfolio summaries containing canonical page links, the full 72-project catalog, peer-reviewed JIPI journal metadata (`Dec 2026`), and all **57** verified credentials (including `iCodeWave Community`, `DNCC`, `DINACOM 2025`, `SEMNASTI 2026`, and `StuntiFy Copyright 001072491`).
* **`src/app/robots.ts`**: Explicitly allows `Googlebot`, `Bingbot`, `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `anthropic-ai`, `Google-Extended`, `Applebot-Extended`, and `Meta-ExternalAgent`.
* **`src/app/sitemap.ts`**: Lists all 6 canonical routes plus `/llms.txt` and `/llms-full.txt`.
* **Per-route metadata layouts**: Synchronized titles, descriptions, canonical URLs, Open Graph tags, and Twitter Card metadata across `layout.tsx`, `about/layout.tsx`, `skills/layout.tsx` (`57 verified credentials`), `projects/layout.tsx` (all `6` featured projects), `repository/layout.tsx` (`72` projects), and `contact/layout.tsx`.
* **Structured Data**: Root JSON-LD schema referencing **Dian Nuswantoro University** and social profiles.

---

## Screenshots

> All screenshots below were captured in **Full-HD (`1920x1080`)** directly from the live app and live in [`img/`](./img).

| About & Education Roadmap (`/about`) | Skills & Radar Map (`/skills`) |
| :---: | :---: |
| ![Full-HD About page with Dian Nuswantoro University and bulleted activities](img/02-about-page.png) | ![Full-HD Skills page with SVG Radar chart and proficiency bars](img/03-skills-page.png) |
| **About Me**: Dian Nuswantoro University roadmap, bulleted `Activities` (`DNCC` & `SEMNASTI 2026`), and `Experience & Mentorship` right below. | **Skills & Tech Stack**: Custom SVG Core Competency Radar Map and Domain Proficiency Breakdown. |

| Featured Projects (`/projects`) | Repository Explorer (`/repository`) |
| :---: | :---: |
| ![Full-HD Featured Projects with InsightSQL and SpendSense](img/04-projects-page.png) | ![Full-HD Repository Explorer with category pills and Year/Month date picker](img/05-repository-page.png) |
| **Featured Projects**: Case study cards with tech badges, verified GitHub dates (`JAN 2026`, `FEB 2026`), and detail dialogs. | **Explore Repository**: 72 cataloged projects, category pills, `Impact` dropdown, `Date: All` calendar picker, and aligned card headers. |

---

## How It Works

### System Architecture

```mermaid
flowchart LR
    subgraph Client[Next.js 15 Client Layer]
        PAGES[App Router Pages: Home, About, Skills, Projects, Repository, Contact]
        CTX[NavigationContext: Active Tab, Credential Tab & 6 Vibe Themes]
        DATE[DateFilterPopover: Shared Non-Modal Year & Month Picker]
        PAGES --- CTX
        PAGES --- DATE
    end

    subgraph Data[Static Verified Data Layer]
        CRED[credentials-data.ts: 57 Verified Records + IP]
        REPOS[repos-data.ts: 72 Cataloged Projects]
        GH[github-stats API + fallback cache]
    end

    subgraph Services[Server & Cloud Integrations]
        GENKIT[Genkit Flow: chatWithAIAssistantFlow]
        HF[Hugging Face Spaces FastAPI Backend]
        FB[Firebase Firestore: contactMessages]
        GENKIT --> HF
    end

    Client --> Data
    PAGES --> GENKIT
    PAGES --> FB
```

### Shared Date Filtering Flow

```mermaid
sequenceDiagram
    actor Visitor
    participant UI as AllCredentialsPage / RepositoryPage
    participant Pop as DateFilterPopover
    participant Util as parseDateCoverage / matchesDateFilter

    Visitor->>Pop: Click "Date: All"
    Pop-->>Visitor: Open non-modal Year & Month popover (zero scroll shift)
    Visitor->>Pop: Pick Year (e.g. 2026) and Month (e.g. Mar)
    Pop->>UI: Update activeYear and activeMonth
    UI->>Util: Match single dates & multi-month spans
    Util-->>UI: Return matching credentials or repositories
```

---

## Verified Credentials, Experience, and Repository Breakdown

### Credentials by Tab & Issuer (`57` Total)

| Tab | Issuer / Category | Count | Date Coverage |
| :--- | :--- | ---: | :--- |
| **Certifications (29)** | IBM (via Coursera) | 17 | Oct 2025 to May 2026 |
| **Certifications (29)** | Dicoding | 8 | Feb 2024 to Nov 2025 (3-year validity) |
| **Certifications (29)** | Oracle | 4 | Oct 2025 to Nov 2025 (2-year validity) |
| **Course Badges (25)** | Coursera (Credly & verify links) | 23 | Oct 2025 to May 2026 |
| **Course Badges (25)** | IBM (Granite badges on Credly) | 2 | Jul 2025 to Aug 2025 |
| **Experience & Events (3)** | iCodeWave Community (`Internship`) | 1 | Mar 2 to Jun 30, 2026 |
| **Experience & Events (3)** | HMTI UDINUS (`Seminar`) | 1 | Nov 28, 2026 |
| **Experience & Events (3)** | DNCC (`Organization` + `DINACOM 2025`) | 1 | Jul 2024 to Aug 2025 (event: Jan 18 to Feb 14, 2025) |

### Cataloged Repositories by Category & Impact (`72` Total)

| Category | Count | | Impact Level | Count |
| :--- | ---: | :--- | :--- | ---: |
| **GenAI** | 19 | | **High Impact** | 34 |
| **Data Science** | 16 | | **Research Oriented** | 17 |
| **Automation** | 15 | | **Production Ready** | 12 |
| **Vibe Coding** | 12 | | **Automation Pro** | 9 |
| **Backend** | 6 | | | |
| **Analytics** | 2 | | **Live Demos / APIs / Kaggle** | **42** |
| **Fun** | 2 | | **With Proof Badges** | **4** |

### Verified Publications, Experience, Events & IP Summary

| Entry | Organization / Issuer | Category | Period / Date | Proof |
| :--- | :--- | :--- | :--- | :--- |
| **Maternal Health Risk Prediction Using AdaBoost with Class Weighting and LIME** | JIPI (ISSN 2540-8984, Vol. 11, No. 4) | Peer-Reviewed Journal (First Author) | Dec 2026 | [DOI: 10.29100/jipi.v11i4.11616](https://doi.org/10.29100/jipi.v11i4.11616) |
| **iOS Developer Internship** | iCodeWave Community | Internship | Mar 2 - Jun 30, 2026 | [Certificate](https://drive.google.com/file/d/1AMKaqvlL1V95q14I7tzRHWwYb6Kxm2Xb/view?usp=sharing) |
| **SEMNASTI 2026: Techvolution - Building Smart Ecosystems with IoT and AI Innovation** | HMTI UDINUS | Seminar | Nov 28, 2026 | [Certificate (No. 236)](https://drive.google.com/file/d/1jAIxrd-S_ykybC3PbhFK0K3dxHAQ2iIH/view) |
| **Staff of Data Analyst Division** | Dian Nuswantoro Computer Club (DNCC) | Organization | Jul 2024 - Aug 2025 | Nested DINACOM proof below |
| **DINACOM Competition 2025 (DINUSFEST 2025)** | Dian Nuswantoro University | Event Division Committee | Jan 18 - Feb 14, 2025 | [Certificate](https://drive.google.com/file/d/1zk1m3CINQscU4X6OKoKXk-6i9UBxg4uo/view?usp=sharing) |
| **StuntiFy - Toddler Stunting Detection Application** | Registered Intellectual Property | Copyright (`001072491`) | Dec 2025 | [Copyright Certificate](https://drive.google.com/file/d/1Zsa2xKClU8iNys6snr1Kuuk8nJT2i_wn/view?usp=sharing) |

---

## Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Framework & Language** | Next.js 15 (App Router, Turbopack in dev), React 19, TypeScript |
| **Styling & Themes** | Tailwind CSS, CSS custom properties (6 global vibe themes) |
| **UI Primitives** | Shadcn UI, Radix UI (`Dialog`, `DropdownMenu`, `Popover`, `Tabs`, `Tooltip`, `Carousel`, `Select`) |
| **Motion, Icons & Charts** | Framer Motion, Tailwind Animate, Lucide React, Simple Icons, Recharts, custom SVG radar/logos |
| **AI & Orchestration** | Genkit AI (`defineFlow`, Zod schemas), Google Gemini, Hugging Face Spaces (FastAPI / LangGraph) |
| **Database & Hosting** | Firebase Firestore (`contactMessages`), Firebase App Hosting config, Vercel |

---

## Project Structure

```text
silvio-ai-portfolio/
├── img/                           # Full-HD (1920x1080) README screenshots
│   ├── 01-hero-home.png
│   ├── 02-about-page.png
│   ├── 03-skills-page.png
│   ├── 04-projects-page.png
│   └── 05-repository-page.png
├── public/                        # Static assets, resume PDF, OG banner, AI SEO files
│   ├── llms.txt                   # Concise LLM portfolio summary
│   ├── llms-full.txt              # Full 72-project & 57-credential LLM knowledge base
│   ├── og-banner.png              # 1200x630 Open Graph preview banner
│   └── Silvio-Christian-Joe-resume.pdf
├── src/
│   ├── ai/                        # Genkit flows & Google AI initialization
│   │   ├── flows/chat-with-ai-assistant.ts
│   │   ├── genkit.ts
│   │   └── dev.ts
│   ├── app/                       # Next.js 15 App Router pages & metadata layouts
│   │   ├── about/                 # Education roadmap, Experience & Mentorship, milestones
│   │   ├── api/                   # Route handlers (github-stats, journal, resume)
│   │   ├── contact/               # Firestore contact form & FAQ
│   │   ├── projects/              # 6 featured case studies, RAG comparison, IP spotlight
│   │   ├── repository/            # 72 cataloged projects with comparison & date filter
│   │   ├── skills/                # Radar chart, role profiles, credential hub
│   │   ├── layout.tsx             # Root layout, SEO metadata, JSON-LD, Firebase provider
│   │   ├── manifest.ts            # Web app manifest
│   │   ├── robots.ts              # Search & AI crawler allowlist
│   │   └── sitemap.ts             # Dynamic sitemap including llms.txt & llms-full.txt
│   ├── components/                # Feature & UI components
│   │   ├── ui/                    # Shadcn UI primitives
│   │   ├── AllCredentialsPage.tsx # 3-tab hub, 2-row filters, nested DINACOM verification
│   │   ├── BootLoader.tsx         # Terminal BIOS loading screen (Updated: 2026.12.26)
│   │   ├── Chatbot.tsx            # Bilingual AI assistant UI
│   │   ├── CommandPalette.tsx     # Ctrl+K command palette
│   │   ├── DateFilterPopover.tsx  # Shared non-modal Year & Month calendar picker
│   │   ├── IssuerLogo.tsx         # Custom SVG marks (Oracle, IBM, Coursera, Dicoding, iCodeWave, HMTI UDINUS, DNCC)
│   │   ├── TechMarquee.tsx        # Infinite tech stack marquee
│   │   └── TerminalModal.tsx      # Interactive CLI modal
│   ├── context/                   # Navigation, credential tab & vibe theme state
│   ├── firebase/                  # Firebase SDK setup, hooks & error emitter
│   ├── hooks/                     # Custom React hooks
│   └── lib/                       # Static data & helpers (credentials-data.ts, repos-data.ts, github-stats.ts)
├── docs/                          # Backend specification notes
├── firestore.rules                # Firestore security rules (create-only contactMessages)
├── tailwind.config.ts
└── package.json
```

---

## Getting Started

### Prerequisites

* [Node.js](https://nodejs.org/) **18+** (20+ recommended)
* npm (included with Node.js)
* A Google Generative AI API key (optional, for local Genkit UI testing)
* A Firebase project (optional, for persisting contact form submissions)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/viochris/silvio-ai-portfolio.git
cd silvio-ai-portfolio

# 2. Install dependencies
npm install

# 3. Create .env for local Genkit testing (optional)
# GOOGLE_GENAI_API_KEY=your_api_key_here

# 4. Start the development server
npm run dev
```

Open **http://localhost:9002/** in your browser.

---

## Configuration and Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Next.js 15 with Turbopack on port `9002`. |
| `npm run build` | Creates a production build (`NODE_ENV=production next build`). |
| `npm run start` | Serves the compiled production build locally. |
| `npm run typecheck` | Runs strict TypeScript type checking (`tsc --noEmit`). |
| `npm run genkit:dev` | Launches the Genkit developer UI against `src/ai/dev.ts`. |
| `npm run genkit:watch` | Runs Genkit in watch mode via `tsx`. |

---

## Production Build and Deployment

```bash
npm run typecheck && npm run build
```

The repository deploys directly to **Vercel** (live at [silvio-ai-portfolio.vercel.app](https://silvio-ai-portfolio.vercel.app/)) and also includes `apphosting.yaml` for Firebase App Hosting. When deploying a fork on a custom domain, update `SITE_URL` in `src/app/layout.tsx`, `baseUrl` in `src/app/sitemap.ts`, `host`/`sitemap` in `src/app/robots.ts`, and the canonical URLs in `public/llms.txt` and `src/app/*/layout.tsx`.

---

## Design Challenges and Solutions

| # | Challenge | Solution |
| :--- | :--- | :--- |
| 1 | **Radix `DropdownMenu` caused horizontal layout jitter on Windows.** Default `modal={true}` locked body scroll and hid the scrollbar when opening filters. | Built `DateFilterPopover` on Radix `Popover` and added `modal={false}` to filter `DropdownMenu` instances so scrolling never locks or shifts. |
| 2 | **Long proof badges (`COPYRIGHT #001072491`) wrapped the date onto an awkward extra line on `/repository`.** | Moved `repo.date` cleanly next to the `</>` icon in the top row, giving `Impact` and `COPYRIGHT #001072491` full width on a single aligned row. |
| 3 | **Mixed credential types diluted internship weight.** Mixing internships and seminars with exam certifications obscured practical experience. | Added a dedicated **Experience & Events** tab, color-coded category badges (`Internship`, `Seminar`, `Organization`), custom SVG marks, and a separate **Experience & Mentorship** section on `/about`. |
| 4 | **Organization certificates belong to specific events, not the whole term.** | Introduced optional `subActivity` blocks inside both `about/page.tsx` and `credentials-data.ts`, placing the **DINACOM 2025** certificate inside its own sub-section while still counting it under `Verified Proof`. |
| 5 | **Duplicate calendar date logic between `/skills` and `/repository`.** | Extracted `parseDateCoverage`, `matchesDateFilter`, and `<DateFilterPopover />` into a single shared component handling single dates, month-year labels, and multi-month spans. |
| 6 | **Keeping AI search crawlers in sync with portfolio updates.** | Updated `public/llms.txt`, `public/llms-full.txt`, and per-route `layout.tsx` metadata alongside `robots.ts` and `sitemap.ts` so LLM crawlers always index accurate project and credential counts. |

---

## Known Limitations

* **Cold-start latency on the AI chatbot:** The Hugging Face Spaces FastAPI backend may pause when idle and take a few seconds to wake on the first request.
* **No ESLint config checked in:** `npm run lint` invokes interactive `next lint` setup until a flat or `.eslintrc` config is added. Type safety is verified via `npm run typecheck`.
* **Static Tableau dates:** Two Tableau Public dashboards inside `repos-data.ts` (`Supermarket Sales Dashboard` and `Bike Sales Executive Dashboard`) do not carry GitHub `date` fields because they are not hosted on GitHub.
* **Local-only theme persistence:** Selected vibe themes are stored strictly in `localStorage` on the visitor's browser.

---

## Roadmap

### Completed

- [x] 3-tab **Verified Credentials Hub** (`29` Certifications, `25` Course Badges, `3` Experience & Events) with real issue/expiration dates
- [x] **Experience & Mentorship** section on `/about` (`iCodeWave Community`, `DNCC`, and nested `DINACOM Competition 2025`)
- [x] Custom SVG marks in `IssuerLogo.tsx` for Oracle, IBM, Coursera, Dicoding, iCodeWave, HMTI UDINUS, and DNCC
- [x] Shared non-modal **Year & Month** calendar filter (`DateFilterPopover`) on both `/skills` and `/repository`
- [x] Aligned GitHub creation dates on **6** featured case studies and **70** GitHub-hosted repositories
- [x] Synchronized SEO and AI search indexing (`llms.txt`, `llms-full.txt`, `robots.ts`, `sitemap.ts`, and all route `layout.tsx` files)
- [x] Full-HD `1920x1080` README screenshots inside `img/`

### Planned

- [ ] Add an ESLint configuration tailored to Next.js 15 and React 19.
- [ ] Add release dates for the two Tableau Public dashboards in `repos-data.ts`.
- [ ] Keep `credentials-data.ts`, `llms.txt`, and `llms-full.txt` synced as new certificates and projects ship.

---

## Troubleshooting

| Problem | Likely cause and fix |
| :--- | :--- |
| AI chatbot says the engine is waking up or fails briefly | The Hugging Face Spaces free-tier backend sleeps when idle. Wait a few seconds and send the message again. |
| Filter dropdowns look unstyled or fail to close | Ensure JavaScript is enabled and reload the page so Radix UI portals mount cleanly. |
| Two Tableau dashboards disappear when filtering by month/year | `Supermarket Sales Dashboard` and `Bike Sales Executive Dashboard` are hosted on Tableau Public and intentionally have no GitHub `date` field; clear the `Date` filter to view all 72 projects. |
| Contact form submission fails locally | Firestore writes require valid Firebase config and network access to the configured project. |
| Port `9002` is already in use during `npm run dev` | Stop the existing Next.js dev server or pass a different port via `npx next dev -p 9003`. |

---

## Contributing

Contributions, feedback, and bug reports are welcome.

1. Fork the repository and create a feature branch: `git checkout -b feature/your-feature`.
2. Make your changes and run `npm run typecheck && npm run build`.
3. Commit with a clear message and open a pull request describing what changed.

---

## Contact and Connect

Feel free to reach out for internships, freelance engineering contracts, collaborations, or technical discussions.

* **LinkedIn**: [Silvio Christian Joe](https://www.linkedin.com/in/silvio-christian-joe)
* **GitHub**: [@viochris](https://github.com/viochris)
* **Kaggle**: [@viochristian](https://www.kaggle.com/viochristian)
* **X (Twitter)**: [@SilvioCodes](https://x.com/SilvioCodes)
* **YouTube**: [@silviocodes](https://youtube.com/@silviocodes)
* **TikTok**: [@silvio.codes](https://www.tiktok.com/@silvio.codes?_r=1&_t=ZS-96drUPoz4zP)
* **Medium**: [@silviochristian](https://medium.com/@silviochristian)
* **Instagram**: [@silvio.codes](https://www.instagram.com/silvio.codes)
* **Email**: [viochristian12@gmail.com](mailto:viochristian12@gmail.com)

---

<div align="center">

Built by [@viochris](https://github.com/viochris)

**[Live Demo](https://silvio-ai-portfolio.vercel.app/)** · **[GitHub Repository](https://github.com/viochris/silvio-ai-portfolio)** · **[Report an Issue](https://github.com/viochris/silvio-ai-portfolio/issues)**

</div>
