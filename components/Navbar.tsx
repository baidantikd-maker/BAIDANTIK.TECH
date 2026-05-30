'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'

const NAV_LINKS = [
  { label: 'About Me', href: '#about-me' },
  { label: 'Tech Stack', href: '#tech-stack' },
  { label: 'My Projects', href: '#my-projects' },
  { label: 'Contact Me', href: '#contact-me' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { scrollY } = useScroll()

  useEffect(() => {
    const unsub = scrollY.on('change', (y) => setIsScrolled(y > 60))
    return unsub
  }, [scrollY])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.21, 1.11, 0.81, 0.99] }}
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-10 py-4"
      >
        <div
          className={`max-w-7xl mx-auto flex items-center justify-between rounded-2xl px-6 py-3 transition-all duration-500 ${
            isScrolled
              ? 'glass backdrop-blur-xl border border-white/[0.07] bg-black/40'
              : 'bg-transparent'
          }`}
        >
          {/* Logo / Name */}
          <Link href="/" className="group flex items-center gap-3" aria-label="Home">
            <div className="w-8 h-8 rounded-lg bg-[#c8ff00] flex items-center justify-center">
              <span className="text-black font-black text-sm">BD</span>
            </div>
            <span className="text-white font-semibold text-sm tracking-tight hidden sm:block">
              Baidantik Das
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                id={`nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => handleNavClick(link.href)}
                className="animated-underline px-4 py-2 text-sm text-white/50 hover:text-white transition-colors duration-200 font-medium rounded-xl hover:bg-white/5"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            {/* Mobile hamburger */}
            <button
              id="nav-mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-xl hover:bg-white/5 transition-colors"
              aria-label="Toggle menu"
            >
              <motion.span
                className="block w-5 h-px bg-white"
                animate={mobileOpen ? { rotate: 45, y: 2 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="block w-5 h-px bg-white"
                animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="block w-5 h-px bg-white"
                animate={mobileOpen ? { rotate: -45, y: -2 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-x-0 top-24 z-40 mx-4 rounded-2xl glass border border-white/[0.07] p-6 backdrop-blur-xl bg-black/80"
          >
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left px-4 py-3 text-base font-medium text-white/70 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-200"
                >
                  {link.label}
                </motion.button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
