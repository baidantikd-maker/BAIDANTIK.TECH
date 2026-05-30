'use client'

import { useCallback } from 'react'
import { useSpring } from 'framer-motion'
import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar'
import Overlay from '@/components/Overlay'
import AboutMe from '@/components/AboutMe'
import TechStack from '@/components/TechStack'
import Projects from '@/components/Projects'
import ContactMe from '@/components/ContactMe'

const Plasma = dynamic(() => import('@/components/Plasma'), {
  ssr: false,
})

// Dynamically import the canvas component (client-only, no SSR)
const ScrollyCanvas = dynamic(() => import('@/components/ScrollyCanvas'), {
  ssr: false,
  loading: () => (
    <div style={{ height: '500vh' }} className="bg-[#0a0a0a]" />
  ),
})

export default function Home() {
  // Shared spring-smoothed scroll progress passed from ScrollyCanvas → Overlay
  const progressValue = useSpring(0, { stiffness: 80, damping: 20 })

  const handleProgress = useCallback(
    (p: number) => {
      progressValue.set(p)
    },
    [progressValue]
  )

  return (
    <main className="relative bg-[#0a0a0a] min-h-screen">
      <Navbar />

      {/* ─── Scrollytelling section ─────────────────── */}
      <div className="relative">
        <ScrollyCanvas onProgressChange={handleProgress} />
        {/* Overlay sits in a portal-like sticky layer */}
        <div
          className="absolute top-0 left-0 w-full pointer-events-none"
          style={{ height: '500vh' }}
        >
          <div className="sticky top-0 h-screen w-full">
            <Overlay scrollProgress={progressValue} />
          </div>
        </div>
      </div>

      {/* ─── Below-fold sections ─────────────────────── */}
      <div className="relative z-10">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="sticky top-0 h-screen w-full">
            <Plasma
              color="#5c10a7"
              speed={0.6}
              direction="forward"
              scale={1.1}
              opacity={0.8}
              mouseInteractive={true}
            />
          </div>
        </div>
        <div className="relative z-10">
          {/* Separator gradient */}
          <div className="h-24 bg-gradient-to-b from-[#0a0a0a] to-transparent" />
          <AboutMe />
          <div className="mx-6 md:mx-12 lg:mx-24 h-px bg-white/[0.05]" />
          <TechStack />
          <div className="mx-6 md:mx-12 lg:mx-24 h-px bg-white/[0.05]" />
          <Projects />
          <div className="mx-6 md:mx-12 lg:mx-24 h-px bg-white/[0.05]" />
          <ContactMe />
        </div>
      </div>
    </main>
  )
}
