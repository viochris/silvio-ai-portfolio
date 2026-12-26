import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Silvio Christian, Joe | Education, Timeline & GitHub Metrics',
  description:
    'Learn about Silvio Christian, Joe (Vio), an Informatics Engineering student at Dian Nuswantoro University (GPA 3.96/4.00), first-author JIPI journal researcher (Dec 2026), and AI Engineer specializing in Data Science, NLP, and AI Agents.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Silvio Christian, Joe | Data Scientist & AI Engineer',
    description:
      'Academic background at Dian Nuswantoro University (UDINUS), first-author peer-reviewed JIPI journal publication (Dec 2026), technical evolution timeline, and GitHub metrics.',
    url: 'https://silvio-ai-portfolio.vercel.app/about',
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
