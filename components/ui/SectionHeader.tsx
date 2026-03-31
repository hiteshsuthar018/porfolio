'use client';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  tag: string;
  title: string;
  subtitle?: string;
  inView: boolean;
}

export default function SectionHeader({ tag, title, subtitle, inView }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="mb-16 text-center"
    >
      <span className="inline-block font-mono text-[#00e5ff] text-sm mb-4 px-3 py-1 border border-[rgba(0,229,255,0.2)] rounded-full bg-[rgba(0,229,255,0.04)]">
        {tag}
      </span>
      <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-[#f0f0ff] mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-[#8888aa] text-lg max-w-2xl mx-auto leading-relaxed font-light">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
