'use client';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import SectionHeader from '@/components/ui/SectionHeader';

interface Skill {
  id: string;
  name: string;
  category: string;
  level: number;
}

const categoryIcons: Record<string, string> = {
  Frontend: '🎨',
  Backend: '⚙️',
  Tools: '🛠️',
  Web3: '🔗',
};

const categoryColors: Record<string, string> = {
  Frontend: 'from-[#00e5ff] to-[#2979ff]',
  Backend: 'from-[#2979ff] to-[#7c3aed]',
  Tools: 'from-[#7c3aed] to-[#00e5ff]',
  Web3: 'from-[#00e5ff] to-[#7c3aed]',
};

function SkillBar({ skill, inView, delay }: { skill: Skill; inView: boolean; delay: number }) {
  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[#f0f0ff] text-sm font-medium">{skill.name}</span>
        <span className="text-[#44445a] text-xs font-mono">{skill.level}%</span>
      </div>
      <div className="h-1.5 bg-[#1a1a2e] rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${categoryColors[skill.category] || 'from-[#00e5ff] to-[#2979ff]'}`}
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : {}}
          transition={{ delay, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}

export default function SkillsSection({ skills }: { skills: Skill[] }) {
  const { ref, inView } = useInView();

  // Group by category
  const grouped = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  const categories = Object.keys(grouped);

  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#2979ff]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <SectionHeader
          tag="// skills"
          title="My Toolkit"
          subtitle="Technologies and tools I work with daily"
          inView={inView}
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, catIdx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + catIdx * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 rounded-2xl bg-[#0d0d18] border border-[#1a1a2e] hover:border-[rgba(0,229,255,0.15)] transition-colors"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{categoryIcons[category] ?? '💡'}</span>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#f0f0ff]">{category}</h3>
                  <p className="text-[#44445a] text-xs">{grouped[category].length} skills</p>
                </div>
              </div>

              {grouped[category].map((skill, skillIdx) => (
                <SkillBar
                  key={skill.id}
                  skill={skill}
                  inView={inView}
                  delay={0.3 + catIdx * 0.15 + skillIdx * 0.05}
                />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Tech pills at bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-12 flex flex-wrap justify-center gap-3"
        >
          {skills.map((skill) => (
            <motion.span
              key={skill.id}
              whileHover={{ scale: 1.08, y: -2 }}
              className="px-4 py-2 text-sm font-mono bg-[rgba(0,229,255,0.04)] text-[#8888aa] border border-[#1a1a2e] rounded-full hover:border-[rgba(0,229,255,0.25)] hover:text-[#00e5ff] transition-all cursor-default"
            >
              {skill.name}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
