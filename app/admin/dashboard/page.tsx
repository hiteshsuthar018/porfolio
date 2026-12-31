import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export default async function DashboardPage() {
  const [projectCount, expCount, skillCount] = await Promise.all([
    prisma.project.count(),
    prisma.experience.count(),
    prisma.skill.count(),
  ]);

  const stats = [
    { label: 'Projects', value: projectCount, href: '/admin/projects', color: 'from-[#00e5ff] to-[#2979ff]', icon: '🚀' },
    { label: 'Experiences', value: expCount, href: '/admin/experience', color: 'from-[#2979ff] to-[#7c3aed]', icon: '💼' },
    { label: 'Skills', value: skillCount, href: '#', color: 'from-[#7c3aed] to-[#00e5ff]', icon: '⚡' },
  ];

  const quickLinks = [
    { label: 'Add New Project', href: '/admin/projects', desc: 'Showcase your latest work', icon: '➕' },
    { label: 'Update About', href: '/admin/about', desc: 'Edit your bio & details', icon: '✏️' },
    { label: 'Manage Experience', href: '/admin/experience', desc: 'Add or edit work history', icon: '📋' },
    { label: 'View Portfolio', href: '/', desc: 'See the live site', icon: '👁️' },
  ];

  return (
    <div className="max-w-5xl">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-[#f0f0ff] mb-2">Dashboard</h1>
        <p className="text-[#8888aa]">The public portfolio uses reviewed content in Git by default. To enable the database CMS, seed the current content and set PORTFOLIO_CONTENT_SOURCE=database.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href}>
            <div className="p-6 rounded-2xl bg-[#0d0d18] border border-[#1a1a2e] hover:border-[rgba(0,229,255,0.2)] transition-all card-hover">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl">{stat.icon}</span>
                <span className={`text-3xl font-display font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                  {stat.value}
                </span>
              </div>
              <div className="text-[#8888aa] text-sm">{stat.label}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick links */}
      <h2 className="font-display text-xl font-bold text-[#f0f0ff] mb-4">Quick Actions</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {quickLinks.map((link) => (
          <Link key={link.label} href={link.href}>
            <div className="flex items-start gap-4 p-5 rounded-2xl bg-[#0d0d18] border border-[#1a1a2e] hover:border-[rgba(0,229,255,0.2)] transition-all card-hover group">
              <span className="text-2xl mt-0.5">{link.icon}</span>
              <div>
                <div className="font-semibold text-[#f0f0ff] group-hover:text-[#00e5ff] transition-colors mb-1">{link.label}</div>
                <div className="text-[#44445a] text-sm">{link.desc}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
