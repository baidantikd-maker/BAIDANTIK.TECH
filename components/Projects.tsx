'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

interface Project {
  id: string
  title: string
  category: string
  description: string
  tags: string[]
  year: string
  accentColor: string
  gradient: string
  link?: string
  bgImage?: string
}

const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'UnitedPulse',
    category: 'NGO Platform',
    description:
      'A digital platform empowering NGOs to manage donations, track impact, and connect with volunteers. Built to streamline operations and amplify social change.',
    tags: ['Next.js', 'Tailwind', 'TypeScript', 'Supabase'],
    year: '2024',
    accentColor: '#ff6b35',
    gradient: 'from-[#ff6b35]/10 via-transparent to-transparent',
    link: 'https://united-pulse.vercel.app/',
    bgImage: '/up ss.png',
  },
  {
    id: 'proj-2',
    title: 'Uiphoria MarketPlace',
    category: 'Marketplace Platform',
    description:
      'A modern marketplace connecting buyers and sellers with seamless listings, real-time chat, and secure transactions. Built for scalability and trust.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe'],
    year: '2024',
    accentColor: '#1e3a8a',
    gradient: 'from-[#00d4ff]/10 via-transparent to-transparent',
    bgImage: '/ui.png',
    link: 'https://ui-phoria.vercel.app/',
  },

]

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.7,
      ease: [0.21, 1.11, 0.81, 0.99],
    },
  }),
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      id={project.id}
      className={`group relative rounded-2xl overflow-hidden cursor-pointer ${project.bgImage ? '' : 'glass'} glass-hover`}
      style={{ minHeight: '320px', background: project.bgImage ? 'transparent' : undefined }}
      whileHover={{ y: -6, transition: { duration: 0.3, ease: 'easeOut' } }}
      onClick={() => { if (project.link) window.open(project.link, '_blank') }}
    >
      {/* Background image */}
      {project.bgImage && (
        <div
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-500"
          style={{ backgroundImage: `url(${encodeURI(project.bgImage!)})` }}
        />
      )}

      {/* Background gradient accent */}
      <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

      {/* Glow border on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          boxShadow: `inset 0 0 0 1px ${project.accentColor}33`,
        }}
      />

      <div className={`relative p-7 md:p-8 h-full flex flex-col ${project.bgImage ? 'bg-gradient-to-t from-black/80 via-black/20 to-transparent' : ''}`}>
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <span
              className="text-xs font-mono tracking-widest uppercase"
              style={{ color: project.accentColor }}
            >
              {project.category}
            </span>
            <h3 className="mt-1.5 text-xl md:text-2xl font-bold text-white leading-snug">
              {project.title}
            </h3>
          </div>
          <span className="text-xs text-white/20 font-mono pt-1">{project.year}</span>
        </div>

        {/* Description */}
        <p className="text-white/50 text-sm leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs rounded-full font-medium"
              style={{
                background: `${project.accentColor}12`,
                color: `${project.accentColor}cc`,
                border: `1px solid ${project.accentColor}22`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>


      </div>
    </motion.div>
  )
}

export default function Projects() {
  const headerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(headerRef, { once: true, margin: '-60px' })

  return (
    <section id="my-projects" className="relative py-24 md:py-36 px-6 md:px-12 lg:px-24">
      {/* Section header */}
      <div ref={headerRef} className="mb-16 md:mb-20">
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-xs font-mono tracking-widest text-[#c8ff00] uppercase"
        >
          Selected Work
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.21, 1.11, 0.81, 0.99] }}
          className="mt-3 text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white leading-none"
        >
          Projects that
          <br />
          <span className="gradient-text">define craft.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-5 text-white/40 max-w-lg text-base md:text-lg leading-relaxed"
        >
          A curated selection of work that pushes boundaries — blending engineering precision with artistic vision.
        </motion.p>
      </div>

      {/* Projects grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}
