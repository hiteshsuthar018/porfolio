import { prisma } from '@/lib/prisma';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ExperienceSection from '@/components/ExperienceSection';
import ProjectsSection from '@/components/ProjectsSection';
import SkillsSection from '@/components/SkillsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import CustomCursor from '@/components/CustomCursor';

async function getData() {
  try {
    const [about, projects, experiences, skills] = await Promise.all([
      prisma.about.findFirst(),
      prisma.project.findMany({ orderBy: { order: 'asc' } }),
      prisma.experience.findMany({ orderBy: { order: 'asc' } }),
      prisma.skill.findMany({ orderBy: [{ category: 'asc' }, { order: 'asc' }] }),
    ]);
    return { about, projects, experiences, skills };
  } catch {
    return { about: null, projects: [], experiences: [], skills: [] };
  }
}

export default async function Home() {
  const { about, projects, experiences, skills } = await getData();

  return (
    <SmoothScroll>
      <CustomCursor />
      <Navbar />
      <main>
        <HeroSection about={about} />
        <AboutSection about={about} />
        <ExperienceSection experiences={experiences} />
        <ProjectsSection projects={projects} />
        <SkillsSection skills={skills} />
        <ContactSection about={about} />
      </main>
      <Footer about={about} />
    </SmoothScroll>
  );
}
