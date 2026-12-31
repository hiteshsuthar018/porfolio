import type { Metadata } from 'next';
import Link from 'next/link';
import { getPortfolioContent } from '@/lib/get-portfolio-content';
import { ExternalLink, SiteHeader, SiteFooter } from '@/components/ProfessionalPortfolio';

export const metadata: Metadata = { title: 'Résumé | Hitesh Suthar', description: 'Experience, skills, education and selected software engineering projects.' };
export default async function ResumePage() {
  const { profile, experience, skills, education, projects } = await getPortfolioContent();
  return <div className="professional"><SiteHeader archive /><main className="p-shell p-resume">
    <Link href="/" className="p-back">← Back to portfolio</Link>
    <h1>{profile.name}</h1><h2>{profile.role}</h2><p>{profile.location} · <a href={'mailto:' + profile.email}>{profile.email}</a></p>
    <p><ExternalLink href={profile.github}>GitHub</ExternalLink> · <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink></p>
    <p>{profile.summary}</p>
    <section><h2>Experience</h2>{experience.map(e => <article key={e.role}><h3>{e.role} · {e.company}</h3><p>{e.period} · {e.location}</p><ul>{e.description.map(d => <li key={d}>{d}</li>)}</ul></article>)}</section>
    <section><h2>Technical skills</h2>{skills.map(s => <p key={s.title}><strong>{s.title}:</strong> {s.items.join(', ')}</p>)}</section>
    <section><h2>Selected projects</h2>{projects.filter(p => p.featured).map(p => <article key={p.slug}><h3>{p.repo ? <ExternalLink href={p.repo}>{p.title}</ExternalLink> : p.title}</h3><p>{p.description} {p.evidence}</p></article>)}</section>
    <section><h2>Education & certification</h2><p><strong>{education.degree}</strong><br/>{education.school} · {education.period}</p><p>{education.certification}</p></section>
    <p className="p-print-note">Tip: use your browser’s Print → Save as PDF to save a copy.</p>
  </main><SiteFooter profile={profile} /></div>;
}
