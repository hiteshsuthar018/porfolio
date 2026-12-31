import type { Metadata } from 'next';
import Link from 'next/link';
import { getPortfolioContent } from '@/lib/get-portfolio-content';
import { ProjectCard, SiteHeader, SiteFooter } from '@/components/ProfessionalPortfolio';

export const metadata: Metadata = { title: 'Project archive | Hitesh Suthar', description: 'Selected software engineering projects and experiments by Hitesh Suthar.' };

export default async function ProjectsPage() {
  const { projects, profile } = await getPortfolioContent();
  return <div className="professional"><SiteHeader archive /><main id="main" className="p-shell p-archive">
    <Link href="/#work" className="p-back">← Back to selected work</Link>
    <span className="p-eyebrow">PROJECT ARCHIVE</span><h1>More of my work.</h1>
    <p className="p-archive-intro">A curated collection of projects across AI systems, full-stack applications, Web3 prototypes and interactive software. Source repositories provide implementation details.</p>
    <h2>Featured projects</h2><div className="p-projects">{projects.filter(p => p.featured).map(p => <ProjectCard key={p.slug} project={p} lead={p.slug === 'novarch'} />)}</div>
    <h2>Other projects & experiments</h2><div className="p-projects p-archive-grid">{projects.filter(p => !p.featured).map(p => <ProjectCard key={p.slug} project={p} />)}</div>
  </main><SiteFooter profile={profile} /></div>;
}
