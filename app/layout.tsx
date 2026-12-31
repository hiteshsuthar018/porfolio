import type { Metadata } from 'next';
import './globals.css';
import './portfolio.css';

const title = 'Hitesh Suthar | Software Developer · Agentic AI & Full-Stack';
const description = 'Associate Software Developer building agentic AI applications, full-stack products and reliable backend systems. Explore selected projects, experience and technical skills.';
export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: 'Hitesh Suthar' }],
  openGraph: { title, description, type: 'website' },
  twitter: { card: 'summary', title, description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
