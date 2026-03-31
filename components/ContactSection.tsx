'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import SectionHeader from '@/components/ui/SectionHeader';

interface ContactProps {
  about: {
    email: string;
    github?: string | null;
    linkedin?: string | null;
    phone?: string | null;
  } | null;
}

export default function ContactSection({ about }: ContactProps) {
  const { ref, inView } = useInView();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate sending - integrate your email service here
    await new Promise((r) => setTimeout(r, 1200));
    setStatus('sent');
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setStatus('idle'), 4000);
  };

  const socials = [
    {
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      ),
      label: 'GitHub',
      href: about?.github ?? 'https://github.com/hiteshsuthar018',
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
      label: 'LinkedIn',
      href: about?.linkedin ?? 'https://linkedin.com/in/hitesh-suthar-09302526b',
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      label: 'Email',
      href: `mailto:${about?.email ?? 'hiteshsuthar1520@gmail.com'}`,
    },
  ];

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#00e5ff]/3 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6" ref={ref}>
        <SectionHeader
          tag="// contact"
          title="Let's Work Together"
          subtitle="Have a project in mind? I'd love to hear about it."
          inView={inView}
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h3 className="font-display text-2xl font-bold text-[#f0f0ff] mb-4">
              Ready to build something amazing?
            </h3>
            <p className="text-[#8888aa] leading-relaxed mb-8 font-light">
              I'm currently open to full-time roles and freelance opportunities. Whether you have a project idea, need a collaborator, or just want to say hi — my inbox is always open.
            </p>

            <div className="space-y-4 mb-10">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-[#0d0d18] border border-[#1a1a2e]">
                <div className="w-10 h-10 rounded-lg bg-[rgba(0,229,255,0.08)] flex items-center justify-center text-[#00e5ff]">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="text-[#44445a] text-xs mb-0.5">Email</div>
                  <a href={`mailto:${about?.email}`} className="text-[#f0f0ff] text-sm font-mono hover:text-[#00e5ff] transition-colors">
                    {about?.email ?? 'hiteshsuthar1520@gmail.com'}
                  </a>
                </div>
              </div>

              {about?.phone && (
                <div className="flex items-center gap-4 p-4 rounded-xl bg-[#0d0d18] border border-[#1a1a2e]">
                  <div className="w-10 h-10 rounded-lg bg-[rgba(0,229,255,0.08)] flex items-center justify-center text-[#00e5ff]">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-[#44445a] text-xs mb-0.5">Phone</div>
                    <span className="text-[#f0f0ff] text-sm font-mono">{about.phone}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Socials */}
            <div className="flex gap-4">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 rounded-xl bg-[#0d0d18] border border-[#1a1a2e] flex items-center justify-center text-[#8888aa] hover:text-[#00e5ff] hover:border-[rgba(0,229,255,0.3)] transition-all"
                  title={s.label}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.35, duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[#44445a] text-sm mb-2">Your Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="John Doe"
                  className="admin-input"
                />
              </div>
              <div>
                <label className="block text-[#44445a] text-sm mb-2">Email Address</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="john@example.com"
                  className="admin-input"
                />
              </div>
              <div>
                <label className="block text-[#44445a] text-sm mb-2">Message</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about your project..."
                  className="admin-input resize-none"
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === 'sending' || status === 'sent'}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full btn-primary flex items-center justify-center gap-2 font-display font-semibold text-base transition-all ${
                  status === 'sent' ? 'bg-green-500 text-white' : ''
                }`}
              >
                {status === 'idle' && (
                  <>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                    Send Message
                  </>
                )}
                {status === 'sending' && (
                  <>
                    <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </>
                )}
                {status === 'sent' && '✓ Message Sent!'}
                {status === 'error' && 'Error — Try Again'}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
