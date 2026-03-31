'use client';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import SectionHeader from '@/components/ui/SectionHeader';

interface AboutProps {
  about: {
    name: string;
    title: string;
    bio: string;
    email: string;
    phone?: string | null;
    location?: string | null;
    github?: string | null;
    linkedin?: string | null;
  } | null;
}

const stats = [
  { value: '3+', label: 'Years Experience' },
  { value: '10+', label: 'Projects Built' },
  { value: '2', label: 'Internships' },
  { value: '100%', label: 'Dedication' },
];

export default function AboutSection({ about }: AboutProps) {
  const { ref, inView } = useInView();

  const highlights = [
    { icon: '⚡', text: 'Full Stack with React, Next.js & Node.js' },
    { icon: '🎓', text: 'B.Tech CSE @ SPSU Udaipur (Expected May 2026)' },
    { icon: '🚀', text: 'Currently interning at Kadel Labs (Feb 2025 – Present)' },
    { icon: '🐳', text: 'Docker, CI/CD, AWS cloud infrastructure' },
    { icon: '🔄', text: 'Real-time apps with Socket.io & WebSockets' },
    { icon: '🛢️', text: 'PostgreSQL, MongoDB, Prisma ORM' },
  ];

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* BG gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a12]/50 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <SectionHeader
          tag="// about me"
          title="Who I Am"
          subtitle="A developer who loves building things that make a difference"
          inView={inView}
        />

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Avatar placeholder with initials */}
            <div className="relative mb-8 inline-block">
              <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-[#00e5ff]/20 to-[#2979ff]/20 border border-[rgba(0,229,255,0.2)] flex items-center justify-center text-4xl font-display font-bold gradient-text">
                HS
              </div>
              <span className="absolute -bottom-2 -right-2 w-6 h-6 bg-[#00e5ff] rounded-full flex items-center justify-center text-xs text-[#050508] font-bold">
                ✓
              </span>
            </div>

            <p className="text-[#8888aa] text-lg leading-relaxed mb-6 font-light">
              {about?.bio ?? "I'm a passionate Full Stack Developer with hands-on experience building scalable web applications and desktop tools. I specialize in React, Next.js, Node.js, and cloud-native architectures. I love turning complex problems into clean, elegant solutions."}
            </p>

            <p className="text-[#8888aa] leading-relaxed mb-8 font-light">
              When I'm not coding, I enjoy exploring new technologies, contributing to open-source, and continuously improving my understanding of system design and architecture.
            </p>

            {/* Contact info */}
            <div className="space-y-3">
              {[
                { icon: '📧', label: 'Email', value: about?.email ?? 'hiteshsuthar1520@gmail.com' },
                { icon: '📍', label: 'Location', value: about?.location ?? 'Udaipur, Rajasthan, India' },
                { icon: '📱', label: 'Phone', value: about?.phone ?? '+91 9079659450' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <span className="text-base">{item.icon}</span>
                  <span className="text-[#44445a] text-sm">{item.label}:</span>
                  <span className="text-[#f0f0ff] text-sm font-mono">{item.value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Highlights + Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Highlights grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {highlights.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.07, duration: 0.5 }}
                  className="flex items-start gap-3 p-3 rounded-xl bg-[#0d0d18] border border-[#1a1a2e] hover:border-[rgba(0,229,255,0.2)] transition-colors"
                >
                  <span className="text-lg mt-0.5">{item.icon}</span>
                  <span className="text-[#8888aa] text-sm leading-snug">{item.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.6 + i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="text-center p-4 rounded-xl bg-[#0d0d18] border border-[#1a1a2e] hover:border-[rgba(0,229,255,0.15)] transition-colors group"
                >
                  <div className="font-display text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                  <div className="text-[#44445a] text-xs">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
