'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const TECH_CATEGORIES = [
  {
    name: 'Frontend',
    color: '#4f8cf7',
    items: [
      { name: 'React', level: 98 },
      { name: 'Next.js', level: 96 },
      { name: 'TypeScript', level: 94 },
      { name: 'Framer Motion', level: 90 },
      { name: 'Three.js', level: 80 },
    ],
  },
  {
    name: 'Backend',
    color: '#3b82f6',
    items: [
      { name: 'Node.js', level: 92 },
      { name: 'Python', level: 85 },
      { name: 'PostgreSQL', level: 88 },
      { name: 'GraphQL', level: 84 },
      { name: 'Redis', level: 78 },
    ],
  },
  {
    name: 'Design & Tools',
    color: '#6366f1',
    items: [
      { name: 'Figma', level: 92 },
      { name: 'WebGL', level: 75 },
      { name: 'Docker', level: 82 },
      { name: 'Git', level: 95 },
      { name: 'AWS', level: 80 },
    ],
  },
]

const TOOL_LOGOS = [
  'React', 'Next.js', 'TypeScript', 'Tailwind', 'Framer Motion',
  'Node.js', 'Python', 'PostgreSQL', 'GraphQL', 'Figma',
  'Three.js', 'Docker', 'AWS', 'Redis', 'WebGL',
]

function SkillBar({ name, level, color, index }: { name: string; level: number; color: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium text-blue-200/80">{name}</span>
        <span className="text-xs font-mono" style={{ color }}>{level}%</span>
      </div>
      <div className="h-1 rounded-full bg-white/[0.06] overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}99, ${color})` }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 0.9, delay: index * 0.08, ease: [0.34, 1.56, 0.64, 1] }}
        />
      </div>
    </div>
  )
}

export default function TechStack() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="tech-stack" className="relative py-24 md:py-36 px-6 md:px-12 lg:px-24">
      {/* Header */}
      <div ref={ref} className="mb-16 md:mb-20">
        <motion.span
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="text-xs font-mono tracking-widest text-[#c8ff00] uppercase"
        >
          Expertise
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.7, ease: [0.21, 1.11, 0.81, 0.99] }}
          className="mt-3 text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white"
        >
          My tech
          <br />
          <span className="gradient-text">arsenal.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-5 text-white/40 max-w-lg text-base md:text-lg leading-relaxed"
        >
          Carefully curated tools and technologies I use to build world-class digital products.
        </motion.p>
      </div>

      {/* Skill bars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 mb-16">
        {TECH_CATEGORIES.map((cat, ci) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15 + ci * 0.1, duration: 0.6 }}
            className="rounded-2xl p-6 md:p-7"
            style={{ background: 'rgba(92, 16, 167, 0.1)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 rounded-full" style={{ background: cat.color }} />
              <h3 className="text-sm font-semibold tracking-widest uppercase font-gaming" style={{ color: cat.color }}>
                {cat.name}
              </h3>
            </div>
            {cat.items.map((item, ii) => (
              <SkillBar key={item.name} name={item.name} level={item.level} color={cat.color} index={ii} />
            ))}
          </motion.div>
        ))}
      </div>

      {/* Scrolling tool logos marquee */}
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 z-10"
          style={{ background: 'linear-gradient(to right, #05000a, transparent)' }} />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 z-10"
          style={{ background: 'linear-gradient(to left, #05000a, transparent)' }} />
        <motion.div
          className="flex gap-4 w-max"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        >
          {[...TOOL_LOGOS, ...TOOL_LOGOS].map((tool, i) => (
            <div
              key={i}
              className="flex items-center justify-center px-5 py-2.5 rounded-full text-sm text-blue-300/50 font-medium whitespace-nowrap"
              style={{ background: 'rgba(92, 16, 167, 0.12)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              {tool}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
