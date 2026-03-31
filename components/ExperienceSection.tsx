'use client';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import SectionHeader from '@/components/ui/SectionHeader';

interface Experience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate?: string | null;
  current: boolean;
  location?: string | null;
  description: string[];
}

export default function ExperienceSection({ experiences }: { experiences: Experience[] }) {
  const { ref, inView } = useInView();

  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div className="max-w-4xl mx-auto px-6" ref={ref}>
        <SectionHeader
          tag="// experience"
          title="My Journey"
          subtitle="Where I've worked and what I've built"
          inView={inView}
        />

        <div className="relative">
          {/* Timeline vertical line */}
          <motion.div
            className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[#00e5ff]/0 via-[#00e5ff]/30 to-[#00e5ff]/0"
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'top' }}
          />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-6 top-5 -translate-x-1/2">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    exp.current
                      ? 'border-[#00e5ff] bg-[#00e5ff]/20'
                      : 'border-[#1a1a2e] bg-[#050508]'
                  }`}>
                    {exp.current && (
                      <span className="w-2 h-2 rounded-full bg-[#00e5ff] animate-pulse" />
                    )}
                  </div>
                </div>

                {/* Card */}
                <div className="group p-6 rounded-2xl bg-[#0d0d18] border border-[#1a1a2e] hover:border-[rgba(0,229,255,0.2)] transition-all duration-300 card-hover">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#f0f0ff] mb-1">{exp.role}</h3>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[#00e5ff] font-semibold">{exp.company}</span>
                        {exp.location && (
                          <>
                            <span className="text-[#44445a]">·</span>
                            <span className="text-[#8888aa] text-sm">{exp.location}</span>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="font-mono text-sm text-[#8888aa]">
                        {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                      </span>
                      {exp.current && (
                        <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-[rgba(0,229,255,0.08)] text-[#00e5ff] border border-[rgba(0,229,255,0.2)]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#00e5ff] animate-pulse" />
                          Current
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {exp.description.map((point, j) => (
                      <li key={j} className="flex items-start gap-3 text-[#8888aa] text-sm leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#00e5ff]/40 flex-shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
