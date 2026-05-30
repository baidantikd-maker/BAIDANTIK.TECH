'use client'

import { useEffect, useRef, useState } from 'react'
import { useScroll, useSpring } from 'framer-motion'

const TOTAL_FRAMES = 192
const FRAME_PREFIX = '/sequence/frame_'
const FRAME_SUFFIX = '_delay-0.041s.webp'

function getFramePath(index: number): string {
  const padded = String(index).padStart(3, '0')
  return `${FRAME_PREFIX}${padded}${FRAME_SUFFIX}`
}

interface ScrollyCanvasProps {
  onProgressChange?: (progress: number) => void
}

export default function ScrollyCanvas({ onProgressChange }: ScrollyCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imagesRef = useRef<HTMLImageElement[]>([])
  const currentFrameRef = useRef(0)
  const animFrameRef = useRef<number>(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const [loadProgress, setLoadProgress] = useState(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    restDelta: 0.001,
  })

  // Notify parent of progress
  useEffect(() => {
    if (!onProgressChange) return
    return smoothProgress.on('change', (v) => onProgressChange(v))
  }, [smoothProgress, onProgressChange])

  // Preload all images
  useEffect(() => {
    const images: HTMLImageElement[] = new Array(TOTAL_FRAMES)
    let loaded = 0

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image()
      img.src = getFramePath(i)
      img.onload = () => {
        loaded++
        setLoadProgress(Math.round((loaded / TOTAL_FRAMES) * 100))
        if (loaded === TOTAL_FRAMES) {
          imagesRef.current = images
          setIsLoaded(true)
          drawFrame(0, images)
        }
      }
      img.onerror = () => {
        loaded++
        if (loaded === TOTAL_FRAMES) {
          imagesRef.current = images
          setIsLoaded(true)
        }
      }
      images[i] = img
    }
  }, [])

  // Draw function with cover logic
  function drawFrame(frameIndex: number, images?: HTMLImageElement[]) {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const imgs = images || imagesRef.current
    const img = imgs[frameIndex]
    if (!img || !img.complete || img.naturalWidth === 0) return

    // Use CSS pixel dimensions for drawing (canvas internal px = DPR × CSS px)
    const dpr = window.devicePixelRatio || 1
    const cw = canvas.width / dpr
    const ch = canvas.height / dpr
    const iw = img.naturalWidth
    const ih = img.naturalHeight

    // Object-fit: cover
    const scale = Math.max(cw / iw, ch / ih)
    const sw = iw * scale
    const sh = ih * scale
    const sx = (cw - sw) / 2
    const sy = (ch - sh) / 2

    // Save/restore to avoid transform accumulation
    ctx.save()
    ctx.scale(dpr, dpr)
    ctx.clearRect(0, 0, cw, ch)
    ctx.drawImage(img, sx, sy, sw, sh)
    ctx.restore()
  }

  // Resize handler — set canvas pixel dimensions to match DPR, then redraw
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      // Only reset if dimensions actually changed
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr)
        canvas.height = Math.round(h * dpr)
      }
      drawFrame(currentFrameRef.current)
    }

    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [isLoaded])

  // Scroll-driven animation loop
  useEffect(() => {
    if (!isLoaded) return

    const unsubscribe = smoothProgress.on('change', (progress) => {
      const frameIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(progress * (TOTAL_FRAMES - 1)))
      )

      if (frameIndex === currentFrameRef.current) return
      currentFrameRef.current = frameIndex

      cancelAnimationFrame(animFrameRef.current)
      animFrameRef.current = requestAnimationFrame(() => {
        drawFrame(frameIndex)
      })
    })

    return () => {
      unsubscribe()
      cancelAnimationFrame(animFrameRef.current)
    }
  }, [isLoaded, smoothProgress])

  return (
    <div ref={containerRef} style={{ height: '500vh' }} className="relative">
      {/* Loading overlay */}
      {!isLoaded && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0a0a]">
          <div className="mb-6 text-sm font-medium tracking-widest text-white/40 uppercase">
            Loading Experience
          </div>
          <div className="w-64 h-px bg-white/10 relative overflow-hidden rounded-full">
            <div
              className="absolute inset-y-0 left-0 bg-[#c8ff00] rounded-full transition-all duration-300 ease-out"
              style={{ width: `${loadProgress}%` }}
            />
          </div>
          <div className="mt-4 text-xs text-white/20 font-mono">{loadProgress}%</div>
        </div>
      )}

      {/* Sticky canvas container */}
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full"
          style={{ background: '#0a0a0a' }}
        />
        {/* Gradient vignette for blending */}
        <div className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 40%, rgba(10,10,10,0.6) 100%)',
          }}
        />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, #0a0a0a, transparent)',
          }}
        />
      </div>
    </div>
  )
}
