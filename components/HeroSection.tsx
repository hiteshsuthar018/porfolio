'use client';
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

const ThreeScene = dynamic(() => import('./three/ThreeScene'), { ssr: false });

interface HeroProps {
  about: {
    name: string;
    title: string;
    bio: string;
    github?: string | null;
    linkedin?: string | null;
  } | null;
}

const roles = ['Full Stack Developer', 'React Engineer', 'Node.js Expert', 'Problem Solver'];

function TypewriterText({ words }: { words: string[] }) {
  const elRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer: NodeJS.Timeout;

    const type = () => {
      const el = elRef.current;
      if (!el) return;
      const currentWord = words[wordIndex];

      if (!deleting) {
        el.textContent = currentWord.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === currentWord.length) {
          deleting = true;
          timer = setTimeout(type, 1800);
          return;
        }
        timer = setTimeout(type, 80);
      } else {
        el.textContent = currentWord.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          timer = setTimeout(type, 300);
          return;
        }
        timer = setTimeout(type, 40);
      }
    };

    timer = setTimeout(type, 500);
    return () => clearTimeout(timer);
  }, [words]);

  return (
    <span
      ref={elRef}
      className="gradient-text"
    />
  );
}

export default function HeroSection({ about }: HeroProps) {
  const name = about?.name ?? 'Hitesh Suthar';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.4 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg"
    >
      {/* 3D Canvas */}
      <div className="absolute inset-0 z-0">
        <ThreeScene />
      </div>

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 z-1 bg-gradient-radial from-transparent via-[#050508]/40 to-[#050508]" />

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00e5ff]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#2979ff]/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[rgba(0,229,255,0.2)] bg-[rgba(0,229,255,0.05)] text-[#00e5ff] text-sm font-mono">
              <span className="w-2 h-2 rounded-full bg-[#00e5ff] animate-pulse" />
              Available for opportunities
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight mb-6"
          >
            <span className="block text-[#f0f0ff]">Hi, I'm</span>
            <span className="block gradient-text">{name}</span>
          </motion.h1>

          {/* Typewriter role */}
          <motion.div
            variants={itemVariants}
            className="font-display text-2xl md:text-3xl text-[#8888aa] mb-6 h-10 flex items-center"
          >
            <TypewriterText words={roles} />
            <span className="ml-1 w-0.5 h-7 bg-[#00e5ff] animate-pulse inline-block" />
          </motion.div>

          {/* Short bio */}
          <motion.p
            variants={itemVariants}
            className="text-[#8888aa] text-lg md:text-xl max-w-2xl mb-10 leading-relaxed font-light"
          >
            Building scalable web applications & interactive experiences with{' '}
            <span className="text-[#f0f0ff]">React, Next.js, Node.js</span> and modern cloud architectures.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-14">
            <motion.a
              href="#projects"
              className="btn-primary font-display font-semibold"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              View My Work
            </motion.a>
            <motion.a
              href="#contact"
              className="btn-outline font-display font-medium"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Get In Touch
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="flex items-center gap-6">
            {about?.github && (
              <a
                href={about.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 text-[#8888aa] hover:text-[#00e5ff] transition-colors text-sm font-mono"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </a>
            )}
            {about?.linkedin && (
              <a
                href={about.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 text-[#8888aa] hover:text-[#00e5ff] transition-colors text-sm font-mono"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
                LinkedIn
              </a>
            )}
            <div className="h-px flex-1 max-w-24 bg-[#1a1a2e]" />
            <span className="text-[#44445a] text-xs font-mono">scroll to explore</span>
            <svg className="w-4 h-4 text-[#44445a] animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
            </svg>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator line */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-[#00e5ff]/40"
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      />
    </section>
  );
}
