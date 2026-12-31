import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { defaultContent } from '../lib/portfolio-content';
const prisma = new PrismaClient();

async function main() {
  const { profile, projects, experience, skills } = defaultContent;
  const admin = await prisma.admin.findUnique({ where: { username: 'hitesh' } });
  if (!admin) {
    const password = process.env.ADMIN_PASSWORD;
    if (!password || password.length < 12) throw new Error('Set ADMIN_PASSWORD to a unique password (12+ characters) for the initial admin.');
    await prisma.admin.create({ data: { username: 'hitesh', password: await bcrypt.hash(password, 12) } });
  }
  const about = await prisma.about.findFirst();
  const aboutData = { name: profile.name, title: profile.role, bio: profile.summary, email: profile.email, location: profile.location, github: profile.github, linkedin: profile.linkedin };
  await prisma.about.upsert({ where: { id: about?.id ?? 'default' }, create: { id: 'default', ...aboutData }, update: aboutData });
  for (const [order, p] of Array.from(projects.entries())) {
    const existing = await prisma.project.findFirst({ where: { OR: [{ id: p.slug }, { githubUrl: p.repo }, { title: p.title }] } });
    const data = { title: p.title, description: p.description, techStack: p.tech, githubUrl: p.repo, liveUrl: p.liveUrl, featured: !!p.featured, order };
    await prisma.project.upsert({ where: { id: existing?.id ?? p.slug }, create: { id: p.slug, ...data }, update: data });
  }
  for (const [order, e] of Array.from(experience.entries())) {
    const [startDate, end] = e.period.split(' – ');
    const id = 'portfolio-experience-' + order;
    const existing = await prisma.experience.findFirst({ where: { OR: [{ id }, { company: e.company, role: e.role }] } });
    const data = { company: e.company, role: e.role, startDate, endDate: end === 'Present' ? null : end, current: end === 'Present', location: e.location, description: e.description, order };
    await prisma.experience.upsert({ where: { id: existing?.id ?? id }, create: { id, ...data }, update: data });
  }
  for (const group of skills) {
    for (const [order, name] of Array.from(group.items.entries())) {
      const existing = await prisma.skill.findFirst({ where: { name, category: group.title } });
      if (!existing) await prisma.skill.create({ data: { name, category: group.title, order } });
    }
  }
  console.log('Reviewed portfolio content seeded. Existing unrelated records and admin password retained.');
}
main().catch(error => { console.error(error.message); process.exitCode = 1; }).finally(() => prisma.$disconnect());
