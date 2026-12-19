import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Skills, Tech Stack & 57 Verified Credentials',
  description:
    'Technical capabilities, AI/ML tech stack (Python, LangGraph, LlamaIndex, FastAPI, Scikit-Learn), and 57 verified credentials including 29 certifications, 25 course badges, and 3 experience and event records from Oracle, IBM, Coursera, Dicoding, iCodeWave Community, HMTI UDINUS, and DNCC.',
  alternates: {
    canonical: '/skills',
  },
  openGraph: {
    title: 'Skills, Tech Stack & 57 Verified Credentials | Silvio Christian, Joe',
    description:
      'Explore Silvio Christian, Joe’s AI/Data Science tech stack and 57 verified credentials across certifications, course badges, internships, organizations, and seminars.',
    url: 'https://silvio-ai-portfolio.vercel.app/skills',
  },
};

export default function SkillsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
