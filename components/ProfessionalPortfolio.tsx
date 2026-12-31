import Link from 'next/link';
import { profile as defaultProfile, experience as defaultExperience, defaultContent, type PortfolioProject, type PortfolioContent } from '@/lib/portfolio-content';

function Arrow({ down = false }: { down?: boolean }) {
  return <svg className="p-arrow" aria-hidden="true" viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{down ? <path d="M8 3v10m-4-4 4 4 4-4" /> : <path d="M4 12 12 4M5 4h7v7" />}</svg>;
}
export function ExternalLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children} <Arrow /></a>;
}
export function SiteHeader({ archive = false }: { archive?: boolean }) {
  return <header className="p-header">
    <div className="p-shell p-header-inner">
      <Link href="/" className="p-brand" aria-label="Hitesh Suthar home"><span className="p-monogram">HS<span>.</span></span><span>Hitesh Suthar</span></Link>
      <nav aria-label="Main navigation">
        <Link href={archive ? '/#work' : '#work'}>Work</Link>
        <Link href="/#experience">Experience</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
      <Link href="/resume" className="p-header-resume">Résumé <Arrow /></Link>
    </div>
  </header>;
}
export function SiteFooter({ profile = defaultProfile }: { profile?: PortfolioContent['profile'] } = {}) {
  return <footer className="p-shell p-footer">
    <span>© {new Date().getFullYear()} Hitesh Suthar</span>
    <div><ExternalLink href={profile.github}>GitHub</ExternalLink><ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink><a href={'mailto:' + profile.email}>Email <Arrow /></a></div>
  </footer>;
}
function Tags({ values }: { values: string[] }) {
  return <ul className="p-tags" aria-label="Technologies">{values.map(t => <li key={t}>{t}</li>)}</ul>;
}
function Diagram({ project }: { project: PortfolioProject }) {
  const data: Record<string, { label: string; steps: string[] }> = {
    repolens: { label: 'EVIDENCE PIPELINE', steps: ['Question', 'Source retrieval', 'Citation validation', 'Evidence / abstain'] },
    projectidx: { label: 'COLLABORATIVE IDE', steps: ['Editor', 'Socket.IO', 'File state', 'Docker terminal'] },
    intentbench: { label: 'INTENT EVALUATION', steps: ['Payment intent', 'Unsigned transaction', 'Compare', 'Match / review'] },
  };
  const item = data[project.slug];
  if (!item) return null;
  return <div className={'p-diagram p-diagram-' + project.slug} role="img" aria-label={item.label + ': ' + item.steps.join(' → ')}>
    <span className="p-diagram-label">{item.label}</span>
    <div className="p-diagram-flow">{item.steps.map((s, i) => <div key={s} className="p-diagram-step"><span>{String(i + 1).padStart(2, '0')}</span>{s}</div>)}</div>
    <span className="p-diagram-note">Architecture overview</span>
  </div>;
}
export function ProjectCard({ project, lead = false }: { project: PortfolioProject; lead?: boolean }) {
  return <article className={'p-project' + (lead ? ' p-project-lead' : '')}>
    {lead && project.embedUrl ? <div className="p-media">
      <div className="p-media-top"><span>PROJECT DEMO</span><span>32 SEC · LINKEDIN</span></div>
      <iframe title="Novarch project demonstration: replay of a real agent run" src={project.embedUrl} loading="lazy" allowFullScreen allow="fullscreen" referrerPolicy="strict-origin-when-cross-origin" />
      <p><ExternalLink href={project.postUrl!}>Watch the original post on LinkedIn</ExternalLink></p>
    </div> : project.demo ? <div className="p-media">
      <div className="p-media-top"><span>PROJECT DEMO</span><span>UI walkthrough</span></div>
      <video controls playsInline preload="metadata" poster={project.demo.poster} aria-label={project.demo.label} src={project.demo.src}>
        <a href={project.demo.src}>Open video</a>
      </video>
      <p>{project.demo.label}.</p>
    </div> : project.image ? <img className="p-project-image" src={project.image.src} alt={project.image.alt} loading="lazy" /> : project.featured ? <Diagram project={project} /> : null}
    <div className="p-project-body">
      <div className="p-project-meta"><span>{project.category}</span><span>{project.year}</span></div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      {project.evidence && <p className="p-project-evidence">{project.evidence}</p>}
      <Tags values={project.tech} />
      <div className="p-project-links">
        {project.repo && <ExternalLink href={project.repo}>View source</ExternalLink>}
        {project.liveUrl && <ExternalLink href={project.liveUrl}>Live demo</ExternalLink>}
        {project.postUrl && <ExternalLink href={project.postUrl}>LinkedIn post</ExternalLink>}
      </div>
      {project.embedUrl && project.demo && <details className="p-extra-demo"><summary>View generated product example</summary><video controls playsInline preload="none" poster={project.demo.poster} aria-label={project.demo.label} src={project.demo.src} /><p>{project.demo.label}.</p></details>}
    </div>
  </article>;
}
export function ExperienceList({ experience = defaultExperience }: { experience?: PortfolioContent['experience'] } = {}) {
  return <div className="p-experience-list">{experience.map(item => <article className="p-experience" key={item.role}>
    <div className="p-period">{item.period}<span>{item.location}</span></div>
    <div><h3>{item.role}</h3><p className="p-company">{item.company}</p><ul className="p-bullets">{item.description.map(d => <li key={d}>{d}</li>)}</ul><Tags values={item.tech} /></div>
  </article>)}</div>;
}
export default function ProfessionalPortfolio({ content = defaultContent }: { content?: PortfolioContent }) {
  const { profile, projects, experience, skills, education } = content;
  const featured = projects.filter(p => p.featured);
  return <div className="professional">
    <a className="p-skip" href="#main">Skip to content</a>
    <SiteHeader />
    <main id="main" className="p-shell">
      <section className="p-hero" aria-labelledby="hero-heading">
        <div>
          <div className="p-kicker"><span className="p-status-dot" /> SOFTWARE ENGINEERING · UDAIPUR, INDIA</div>
          <h1 id="hero-heading">Hi, I’m<br/><span>Hitesh Suthar.</span></h1>
          <h2>Engineering useful software.<br/>Making AI systems more reliable.</h2>
          <p>{profile.summary}</p>
          <div className="p-actions"><Link className="p-button p-button-primary" href="#work">Explore my work <Arrow down /></Link><Link className="p-button p-button-secondary" href="/resume">View résumé <Arrow /></Link></div>
        </div>
        <aside className="p-profile-panel" aria-label="Professional profile">
          <div className="p-profile-top"><span className="p-profile-mark">HS<span>.</span></span><span>ENGINEERING<br/>PORTFOLIO</span></div>
          <dl><div><dt>Current role</dt><dd>{profile.role}</dd></div><div><dt>Company</dt><dd>{profile.company}</dd></div><div><dt>Focus</dt><dd>Agentic AI · Backend · Full-stack</dd></div><div><dt>Based in</dt><dd>{profile.location}</dd></div></dl>
          <div className="p-profile-links"><ExternalLink href={profile.github}>GitHub</ExternalLink><ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink></div>
        </aside>
      </section>
      <section id="work" className="p-section">
        <div className="p-section-heading"><div><span className="p-eyebrow">01 / SELECTED WORK</span><h2>Selected projects.</h2></div><p>Projects demonstrating agent orchestration, reliable APIs and end-to-end software engineering.</p></div>
        <div className="p-projects">{featured.map((project, index) => <ProjectCard key={project.slug} project={project} lead={index === 0} />)}</div>
        <div className="p-more"><Link href="/projects" className="p-button p-button-secondary">See more projects <Arrow /></Link><span>More experiments and full-stack work in the archive.</span></div>
      </section>
      <section id="experience" className="p-section">
        <div className="p-section-heading"><div><span className="p-eyebrow">02 / EXPERIENCE</span><h2>Professional experience.</h2></div><p>Software development across agentic AI, backend services and full-stack applications.</p></div>
        <ExperienceList experience={experience} />
      </section>
      <section id="skills" className="p-section">
        <div className="p-section-heading"><div><span className="p-eyebrow">03 / TOOLKIT</span><h2>Technical toolkit.</h2></div><p>Technologies I use to build, integrate and maintain useful systems.</p></div>
        <div className="p-skills">{skills.map(group => <article key={group.title}><h3>{group.title}</h3><p>{group.items.join(' · ')}</p></article>)}</div>
        <div className="p-education"><div><span className="p-eyebrow">EDUCATION</span><h3>{education.degree}</h3><p>{education.school} · {education.period}</p></div><div><span className="p-eyebrow">CERTIFICATION</span><h3>{education.certification}</h3></div></div>
      </section>
      <section id="contact" className="p-contact"><div><span className="p-eyebrow">04 / LET’S CONNECT</span><h2>Let’s build something<br/>useful.</h2><p>I'd be happy to discuss interesting engineering problems, projects and opportunities.</p></div><div className="p-contact-actions"><a className="p-button p-button-primary" href={'mailto:' + profile.email}>Email me <Arrow /></a><ExternalLink href={profile.linkedin}>Connect on LinkedIn</ExternalLink></div></section>
    </main>
    <SiteFooter profile={profile} />
  </div>;
}
