import { unstable_noStore as noStore } from 'next/cache';
import { defaultContent, type PortfolioContent, type PortfolioProject } from './portfolio-content';

const httpsUrl = (value: string | null | undefined) => {
  if (!value) return undefined;
  try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password ? url.toString() : undefined; }
  catch { return undefined; }
};
const normalizedRepo = (value: string | null | undefined) => value?.replace(/\/$/, '').toLowerCase();
const email = (value: string | undefined) => value && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? value : defaultContent.profile.email;

/** The reviewed source-controlled portfolio is the default. Existing CMS
 * installations can deliberately opt into database content after seeding.
 * Media and verified project evidence remain in version control. */
export async function getPortfolioContent(): Promise<PortfolioContent> {
  if (process.env.PORTFOLIO_CONTENT_SOURCE !== 'database') return defaultContent;
  noStore();
  try {
    const { prisma } = await import('./prisma');
    const [about, dbProjects, dbExperience, dbSkills] = await Promise.all([
      prisma.about.findFirst(), prisma.project.findMany({ orderBy: { order: 'asc' } }),
      prisma.experience.findMany({ orderBy: { order: 'asc' } }),
      prisma.skill.findMany({ orderBy: [{ category: 'asc' }, { order: 'asc' }] }),
    ]);
    const curated = defaultContent.projects.map((project): PortfolioProject => {
      const db = dbProjects.find(p => normalizedRepo(p.githubUrl) === normalizedRepo(project.repo));
      return db ? { ...project, title: db.title, description: db.description, tech: db.techStack, featured: db.featured, liveUrl: httpsUrl(db.liveUrl) ?? project.liveUrl } : project;
    });
    const extras: PortfolioProject[] = dbProjects.filter(p => p.githubUrl && !curated.some(c => normalizedRepo(c.repo) === normalizedRepo(p.githubUrl)) && normalizedRepo(p.githubUrl) !== normalizedRepo(defaultContent.profile.github)).map(p => ({
      slug: p.id, title: p.title, description: p.description, category: 'Additional project', year: 'Project', tech: p.techStack,
      evidence: '', repo: httpsUrl(p.githubUrl), liveUrl: httpsUrl(p.liveUrl), featured: false,
      image: httpsUrl(p.imageUrl) ? { src: httpsUrl(p.imageUrl)!, alt: p.title } : undefined,
    }));
    const grouped = new Map<string, string[]>();
    for (const skill of dbSkills) grouped.set(skill.category, [...(grouped.get(skill.category) ?? []), skill.name]);
    return {
      ...defaultContent,
      profile: about ? { ...defaultContent.profile, name: about.name, role: about.title, summary: about.bio, email: email(about.email), location: about.location ?? defaultContent.profile.location, github: httpsUrl(about.github) ?? defaultContent.profile.github, linkedin: httpsUrl(about.linkedin) ?? defaultContent.profile.linkedin } : defaultContent.profile,
      projects: [...curated, ...extras],
      experience: dbExperience.length ? dbExperience.map(e => ({ company: e.company, role: e.role, period: e.startDate + ' – ' + (e.current ? 'Present' : e.endDate ?? ''), location: e.location ?? '', description: e.description, tech: defaultContent.experience.find(d => d.role === e.role)?.tech ?? [] })) : defaultContent.experience,
      skills: grouped.size ? Array.from(grouped.entries()).map(([title, items]) => ({ title, items })) : defaultContent.skills,
    };
  } catch {
    // Public content is always available if the database is unconfigured/offline.
    return defaultContent;
  }
}
