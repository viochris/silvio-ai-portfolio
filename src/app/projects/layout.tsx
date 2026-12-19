import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Featured AI & Data Science Projects | Silvio Christian, Joe',
  description:
    'Explore 6 production AI case studies by Silvio Christian, Joe: InsightSQL (LangGraph Engine), SpendSense (Financial AI), Resume Scanner API, InsightData (AI Analyst), Auto-README Generator (CrewAI), and Botanica AI.',
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    title: 'Featured AI & Data Science Projects | Silvio.AI',
    description:
      'Architecture breakdowns, problem statements, and technical solutions for Silvio Christian, Joe’s flagship GenAI and Machine Learning systems.',
    url: 'https://silvio-ai-portfolio.vercel.app/projects',
  },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
