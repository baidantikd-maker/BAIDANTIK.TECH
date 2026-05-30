'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const SOCIAL_LINKS = [
  { name: 'GitHub', handle: '@baidantik', href: 'https://github.com/baidantikd-maker', icon: 'GH' },
  { name: 'LinkedIn', handle: '/in/baidantik', href: 'https://www.linkedin.com/in/baidantik-das-91ba34388', icon: 'LI' },
  { name: 'Instagram', handle: '@baidantik', href: 'https://www.instagram.com/sopln_i_am_baidantik/', icon: 'IG' },
]

export default function ContactMe() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    await new Promise((res) => setTimeout(res, 1500))
    setSending(false)
    setSent(true)
  }

  return (
    <section id="contact-me" className="relative py-24 md:py-36 px-6 md:px-12 lg:px-24">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: Heading + socials */}
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="text-xs font-mono tracking-widest text-[#c8ff00] uppercase"
            >
              Contact Me
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.7, ease: [0.21, 1.11, 0.81, 0.99] }}
              className="mt-3 text-4xl md:text-5xl font-black tracking-tighter text-white leading-tight"
            >
              Let&apos;s build
              <br />
              <span className="gradient-text">something great.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="mt-5 text-white/40 leading-relaxed max-w-md"
            >
              Have a project in mind? Looking for a developer who cares about craft as much as you do? I&apos;d love to hear from you.
            </motion.p>

            <motion.a
              href="mailto:hello@baidantik.dev"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="mt-8 inline-flex items-center gap-2 text-white/80 hover:text-[#c8ff00] transition-colors duration-200 text-sm font-medium animated-underline"
            >
              hello@baidantik.dev
            </motion.a>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              className="mt-10 grid grid-cols-2 gap-3"
            >
              {SOCIAL_LINKS.map((s, i) => (
                <motion.a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  id={`contact-${s.name.toLowerCase()}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.45 + i * 0.07 }}
                  className="flex items-center gap-3 p-4 rounded-xl glass glass-hover group"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center text-xs font-bold text-white/50 group-hover:text-[#c8ff00] group-hover:bg-[#c8ff00]/10 transition-all duration-200">
                    {s.icon}
                  </div>
                  <div>
                    <div className="text-xs font-medium text-white/70">{s.name}</div>
                    <div className="text-xs text-white/30">{s.handle}</div>
                  </div>
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="glass rounded-3xl p-8 md:p-10 transition-transform duration-300 hover:-translate-y-2"
            style={{ boxShadow: '0 0 20px rgba(200, 255, 0, 0.15), inset 0 0 0 1px rgba(200, 255, 0, 0.2)' }}
          >
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full gap-4 py-12">
                <div className="w-16 h-16 rounded-full bg-[#c8ff00]/10 border border-[#c8ff00]/30 flex items-center justify-center">
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                    <path d="M6 14l6 6 10-12" stroke="#c8ff00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">Message Sent!</h3>
                <p className="text-white/40 text-center text-sm">I&apos;ll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-white/40 mb-2 tracking-wider uppercase">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder-white/20 text-sm focus:outline-none focus:border-[#c8ff00]/40 focus:bg-white/[0.06] transition-all duration-200"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-white/40 mb-2 tracking-wider uppercase">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder-white/20 text-sm focus:outline-none focus:border-[#c8ff00]/40 focus:bg-white/[0.06] transition-all duration-200"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-white/40 mb-2 tracking-wider uppercase">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your project..."
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder-white/20 text-sm focus:outline-none focus:border-[#c8ff00]/40 focus:bg-white/[0.06] transition-all duration-200 resize-none"
                  />
                </div>
                <motion.button
                  type="submit"
                  id="contact-submit"
                  disabled={sending}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-2 w-full py-4 rounded-xl font-semibold text-sm transition-all duration-200 disabled:opacity-60"
                  style={{ background: '#c8ff00', color: '#000' }}
                >
                  {sending ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin" width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <circle cx="8" cy="8" r="6" stroke="#000" strokeWidth="2" strokeDasharray="20" strokeDashoffset="10" />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    'Send Message'
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.6 }}
        className="mt-24 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/20"
      >
        <span>© 2026 Baidantik Das. All rights reserved.</span>
        <span>Built with Next.js · Framer Motion · Canvas API</span>
      </motion.div>
    </section>
  )
}
