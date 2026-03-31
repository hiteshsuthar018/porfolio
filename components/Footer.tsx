import { About } from '@prisma/client';

export default function Footer({ about }: { about: About | null }) {
  return (
    <footer className="border-t border-[#1a1a2e] py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-display text-xl font-bold gradient-text">HS</span>
          <span className="text-[#44445a] text-sm font-mono">
            © {new Date().getFullYear()} {about?.name ?? 'Hitesh Suthar'}
          </span>
        </div>
        <p className="text-[#44445a] text-sm font-mono">
          Built with Next.js · Three.js · Framer Motion
        </p>
        <div className="flex gap-5">
          {about?.github && (
            <a href={about.github} target="_blank" rel="noopener noreferrer" className="text-[#44445a] hover:text-[#00e5ff] transition-colors text-sm">
              GitHub
            </a>
          )}
          {about?.linkedin && (
            <a href={about.linkedin} target="_blank" rel="noopener noreferrer" className="text-[#44445a] hover:text-[#00e5ff] transition-colors text-sm">
              LinkedIn
            </a>
          )}
          {about?.email && (
            <a href={`mailto:${about.email}`} className="text-[#44445a] hover:text-[#00e5ff] transition-colors text-sm">
              Email
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
