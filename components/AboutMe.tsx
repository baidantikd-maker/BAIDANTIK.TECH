'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function AboutMe() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="about-me" className="relative py-24 md:py-36 px-6 md:px-12 lg:px-24">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="text-xs font-mono tracking-widest text-[#c8ff00] uppercase"
            >
              About Me
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.7, ease: [0.21, 1.11, 0.81, 0.99] }}
              className="mt-3 text-4xl md:text-5xl font-black tracking-tighter text-white leading-tight"
            >
              I turn bold ideas
              <br />
              <span className="gradient-text">into reality.</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mt-6 space-y-4 text-white/50 leading-relaxed"
            >
              <p>
                I&apos;m a creative developer with a deep passion for building exceptional digital experiences. I specialize in crafting performant, visually striking web applications that live at the intersection of design and engineering.
              </p>
              <p>
                My approach is holistic — I care about every pixel, every millisecond, and every interaction. From the architecture of a design system to the easing curve of an animation, the details are what separate good from extraordinary.
              </p>
              <p>
                When I&apos;m not coding, I explore generative art, contribute to open source, and obsessively study how the best products in the world are built.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a
                href="#contact-me"
                id="about-contact-cta"
                className="px-6 py-3 rounded-full bg-[#c8ff00] text-black font-semibold text-sm hover:bg-[#d4ff33] transition-all duration-200 hover:shadow-[0_0_20px_rgba(200,255,0,0.4)]"
              >
                Let&apos;s Work Together
              </a>
              <a
                href="#my-projects"
                id="about-projects-cta"
                className="px-6 py-3 rounded-full glass text-white/60 hover:text-white font-medium text-sm transition-all duration-200 glass-hover"
              >
                See My Work
              </a>
            </motion.div>
          </div>

          {/* Right: Stats + Avatar */}
          <div className="flex flex-col gap-6">
            {/* Avatar placeholder — glowing card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="relative rounded-3xl overflow-hidden glass p-1"
              style={{ aspectRatio: '4/3' }}
            >
              <div
                className="w-full h-full rounded-2xl bg-cover bg-center flex items-center justify-center relative"
                style={{ backgroundImage: "url('/topic.webp')" }}
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="text-center relative z-10 mt-auto mb-8">
                  <p className="text-white/90 text-lg font-bold drop-shadow-lg">Baidantik Das</p>
                  <p className="text-white/60 text-sm mt-1 drop-shadow-md">Creative Developer</p>
                </div>
              </div>
              {/* Glow accent */}
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-40 h-20 rounded-full bg-[#c8ff00]/20 blur-3xl pointer-events-none" />
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  )
}
