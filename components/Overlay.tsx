'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'

interface TextSection {
  id: string
  text: string
  subtext: string
  scrollStart: number
  scrollEnd: number
  align: 'left' | 'center' | 'right'
  tag?: string
}

const SECTIONS: TextSection[] = [
  {
    id: 'hero',
    text: 'Creative\nDeveloper.',
    subtext: 'Crafting immersive digital worlds.',
    scrollStart: 0,
    scrollEnd: 0.18,
    align: 'center',
    tag: 'Hello, I am',
  },
  {
    id: 'mission',
    text: 'I build digital\nexperiences.',
    subtext: 'From concept to pixel-perfect execution — every interaction is intentional.',
    scrollStart: 0.28,
    scrollEnd: 0.52,
    align: 'left',
    tag: '— Mission',
  },
  {
    id: 'bridge',
    text: 'Bridging design\n& engineering.',
    subtext: 'Where aesthetics meets performance. Where ideas become reality.',
    scrollStart: 0.62,
    scrollEnd: 0.85,
    align: 'right',
    tag: '— Philosophy',
  },
]

function ParallaxText({
  section,
  containerProgress,
}: {
  section: TextSection
  containerProgress: ReturnType<typeof useSpring>
}) {
  // Opacity: fade in then fade out
  const opacity = useTransform(
    containerProgress,
    [
      section.scrollStart,
      section.scrollStart + 0.05,
      section.scrollEnd - 0.05,
      section.scrollEnd,
    ],
    [0, 1, 1, 0]
  )

  // Parallax Y movement
  const yRaw = useTransform(
    containerProgress,
    [section.scrollStart, section.scrollEnd],
    ['30px', '-30px']
  )
  const y = useSpring(yRaw, { stiffness: 80, damping: 20 })

  // Scale for cinematic entrance
  const scale = useTransform(
    containerProgress,
    [section.scrollStart, section.scrollStart + 0.07],
    [0.94, 1]
  )

  const alignClass =
    section.align === 'center'
      ? 'items-center text-center'
      : section.align === 'left'
      ? 'items-start text-left pl-8 md:pl-16 lg:pl-24'
      : 'items-end text-right pr-8 md:pr-16 lg:pr-24'

  return (
    <motion.div
      style={{ opacity, y, scale }}
      className={`absolute inset-0 flex flex-col justify-center pointer-events-none ${alignClass}`}
    >
      {section.tag && (
        <motion.span
          className="text-xs font-mono tracking-widest text-[#c8ff00] mb-4 uppercase"
          style={{ opacity }}
        >
          {section.tag}
        </motion.span>
      )}

      <div className="overflow-hidden">
        {section.text.split('\n').map((line, i) => (
          <div key={i} className="overflow-hidden">
            <motion.h2
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black leading-none tracking-tighter text-white"
              style={{
                textShadow: '0 0 80px rgba(200,255,0,0.08)',
              }}
            >
              {line}
            </motion.h2>
          </div>
        ))}
      </div>

      <motion.p
        className="mt-5 text-sm sm:text-base md:text-lg text-white/50 font-light max-w-md leading-relaxed"
        style={{ opacity }}
      >
        {section.subtext}
      </motion.p>

      {/* Decorative accent line */}
      <motion.div
        className="mt-6 h-px bg-gradient-to-r from-[#c8ff00] to-transparent"
        style={{
          width: useTransform(
            containerProgress,
            [section.scrollStart + 0.04, section.scrollStart + 0.12],
            ['0px', '120px']
          ),
          opacity,
        }}
      />
    </motion.div>
  )
}

interface OverlayProps {
  scrollProgress: ReturnType<typeof useSpring>
}

export default function Overlay({ scrollProgress }: OverlayProps) {
  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      {SECTIONS.map((section) => (
        <ParallaxText
          key={section.id}
          section={section}
          containerProgress={scrollProgress}
        />
      ))}

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{
          opacity: useTransform(scrollProgress, [0, 0.05], [1, 0]),
        }}
      >
        <span className="text-[10px] tracking-widest text-white/30 uppercase font-mono">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 right-0 bg-[#c8ff00] h-4"
            animate={{ y: ['-100%', '250%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </div>
  )
}
