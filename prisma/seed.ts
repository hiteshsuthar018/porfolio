import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Seed Admin
  const hashedPassword = await bcrypt.hash('kk21kk21', 12);
  await prisma.admin.upsert({
    where: { username: 'hitesh' },
    update: {},
    create: {
      username: 'hitesh',
      password: hashedPassword,
    },
  });
  console.log('✅ Admin seeded');

  // Seed About
  await prisma.about.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      name: 'Hitesh Suthar',
      title: 'Full Stack Developer',
      bio: "I'm a passionate Full Stack Developer with hands-on experience building scalable web applications and desktop tools. Currently interning at Kadel Labs (since Feb 2025), I specialize in React, Next.js, Node.js, and cloud-native architectures. I love turning complex problems into clean, elegant solutions.",
      email: 'hiteshsuthar1520@gmail.com',
      phone: '+91 9079659450',
      location: 'Udaipur, Rajasthan, India',
      github: 'https://github.com/hiteshsuthar018',
      linkedin: 'https://linkedin.com/in/hitesh-suthar-09302526b',
    },
  });
  console.log('✅ About seeded');

  // Seed Experiences
  const experiences = [
    {
      company: 'Kadel Labs',
      role: 'Software Developer Intern',
      startDate: 'Feb 2025',
      endDate: null,
      current: true,
      location: 'Remote',
      description: [
        'Building production-grade features for enterprise web applications',
        'Working with React.js, Next.js and Node.js in an agile environment',
        'Collaborating with cross-functional teams on complex system architecture',
      ],
      order: 0,
    },
    {
      company: 'Bluetick Innovation Pvt Ltd',
      role: 'SDE Intern',
      startDate: 'May 2024',
      endDate: 'Sep 2025',
      current: false,
      location: 'Bengaluru',
      description: [
        'Built cross-platform desktop applications using Electron.js with seamless frontend/backend integration',
        'Developed interactive frontend features using React.js and Canvas for dynamic rendering',
        'Contributed to Next.js projects for optimized server-side rendering and improved web performance',
        'Built and maintained RESTful APIs using Node.js and Express.js',
      ],
      order: 1,
    },
    {
      company: 'Stellanova Global Tech Pvt Ltd',
      role: 'MERN Stack Developer Intern',
      startDate: 'May 2022',
      endDate: 'July 2022',
      current: false,
      location: 'Udaipur, Rajasthan',
      description: [
        'Developed and maintained RESTful APIs using Node.js and Express',
        'Built frontend components using React, improving user experience',
        'Integrated Recoil for state management, replacing Redux',
      ],
      order: 2,
    },
  ];

  for (const exp of experiences) {
    await prisma.experience.create({ data: exp });
  }
  console.log('✅ Experiences seeded');

  // Seed Projects
  const projects = [
    {
      title: 'Real-Time Collaborative Cloud Code Editor',
      description: 'A cloud-based IDX platform where users can instantly create projects from multiple templates (React, Next.js, Vue.js, etc.). Features real-time collaborative code editing with Socket.io, Docker-powered terminals, and seamless multi-user collaboration.',
      techStack: ['React.js', 'Node.js', 'Express.js', 'Docker', 'Socket.io', 'xterm.js'],
      githubUrl: 'https://github.com/hiteshsuthar018',
      featured: true,
      order: 0,
    },
    {
      title: 'Video Sharing Platform',
      description: 'A full-stack YouTube-like video sharing platform with user authentication, media upload, social features (likes, comments), and a responsive UI. Built with React + Tailwind on the frontend and Express/Node.js with MongoDB backend.',
      techStack: ['React', 'Tailwind CSS', 'Express', 'Node.js', 'MongoDB'],
      githubUrl: 'https://github.com/hiteshsuthar018',
      featured: true,
      order: 1,
    },
  ];

  for (const project of projects) {
    await prisma.project.create({ data: project });
  }
  console.log('✅ Projects seeded');

  // Seed Skills
  const skills = [
    // Frontend
    { name: 'React.js', category: 'Frontend', level: 90, order: 0 },
    { name: 'Next.js', category: 'Frontend', level: 85, order: 1 },
    { name: 'TypeScript', category: 'Frontend', level: 80, order: 2 },
    { name: 'Tailwind CSS', category: 'Frontend', level: 90, order: 3 },
    { name: 'HTML5 / CSS3', category: 'Frontend', level: 95, order: 4 },
    { name: 'Framer Motion', category: 'Frontend', level: 75, order: 5 },
    // Backend
    { name: 'Node.js', category: 'Backend', level: 85, order: 0 },
    { name: 'Express.js', category: 'Backend', level: 85, order: 1 },
    { name: 'RESTful APIs', category: 'Backend', level: 88, order: 2 },
    { name: 'PostgreSQL', category: 'Backend', level: 75, order: 3 },
    { name: 'MongoDB', category: 'Backend', level: 80, order: 4 },
    { name: 'Prisma ORM', category: 'Backend', level: 78, order: 5 },
    // Tools & DevOps
    { name: 'Docker', category: 'Tools', level: 75, order: 0 },
    { name: 'Git / GitHub', category: 'Tools', level: 90, order: 1 },
    { name: 'AWS', category: 'Tools', level: 65, order: 2 },
    { name: 'CI/CD Pipelines', category: 'Tools', level: 70, order: 3 },
    { name: 'GitHub Actions', category: 'Tools', level: 72, order: 4 },
    { name: 'Electron.js', category: 'Tools', level: 75, order: 5 },
  ];

  for (const skill of skills) {
    await prisma.skill.create({ data: skill });
  }
  console.log('✅ Skills seeded');

  console.log('\n🎉 Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
