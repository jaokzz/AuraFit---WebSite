"use client"

import { useRef, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion"
import { ArrowDown } from "lucide-react"

const EASE = [0.16, 1, 0.3, 1] as const

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1727314076961-8290150b90cc?w=1920&h=1080&fit=crop&q=90"

const PARTICLES = [
  { top: "14%", left: "9%",  size: 8,  anim: "float-a", dur: "8s",  delay: "0s" },
  { top: "22%", left: "88%", size: 6,  anim: "float-b", dur: "11s", delay: "1.2s" },
  { top: "55%", left: "6%",  size: 4,  anim: "float-c", dur: "13s", delay: "2.5s" },
  { top: "68%", left: "82%", size: 8,  anim: "float-a", dur: "9s",  delay: "0.6s" },
  { top: "38%", left: "93%", size: 5,  anim: "float-b", dur: "10s", delay: "3.1s" },
  { top: "78%", left: "48%", size: 6,  anim: "float-c", dur: "7s",  delay: "1.8s" },
] as const

function MagneticLink({ href, children, className }: { href: string; children: React.ReactNode; className: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 180, damping: 18 })
  const sy = useSpring(my, { stiffness: 180, damping: 18 })

  const onMouseMove = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect()
    const dx = e.clientX - (r.left + r.width / 2)
    const dy = e.clientY - (r.top + r.height / 2)
    if (Math.sqrt(dx * dx + dy * dy) < 90) {
      mx.set(dx * 0.32)
      my.set(dy * 0.32)
    }
  }

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      onMouseMove={onMouseMove}
      onMouseLeave={() => { mx.set(0); my.set(0) }}
    >
      <Link href={href} className={className}>{children}</Link>
    </motion.div>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const mouseTarget = useRef({ x: 0, y: 0 })
  const mouseCurrent = useRef({ x: 0, y: 0 })
  const mouseRaf = useRef<number>(0)
  const rafActive = useRef(false)

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  useEffect(() => {
    const section = ref.current
    if (!section) return

    const tick = () => {
      const dx = mouseTarget.current.x - mouseCurrent.current.x
      const dy = mouseTarget.current.y - mouseCurrent.current.y
      mouseCurrent.current.x += dx * 0.06
      mouseCurrent.current.y += dy * 0.06
      if (bgRef.current) {
        bgRef.current.style.transform = `translate(${mouseCurrent.current.x}px, ${mouseCurrent.current.y}px)`
      }
      // Keep looping until converged; then stop to save CPU
      if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
        mouseRaf.current = requestAnimationFrame(tick)
      } else {
        rafActive.current = false
      }
    }

    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect()
      mouseTarget.current = {
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 30,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 30,
      }
      // Start RAF only if not already running
      if (!rafActive.current) {
        rafActive.current = true
        mouseRaf.current = requestAnimationFrame(tick)
      }
    }

    section.addEventListener("mousemove", onMove, { passive: true })
    return () => {
      section.removeEventListener("mousemove", onMove)
      cancelAnimationFrame(mouseRaf.current)
      mouseRaf.current = 0
      rafActive.current = false
    }
  }, [])

  return (
    <section ref={ref} className="relative h-screen min-h-[600px] overflow-hidden flex items-center justify-center">
      {/* Scroll parallax wrapper */}
      <motion.div style={{ y: imageY }} className="absolute inset-0 -z-10 scale-110">
        {/* Mouse parallax — only the image moves */}
        <div ref={bgRef} className="absolute inset-0">
          <Image
            src={HERO_IMAGE}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        {/* Overlay is outside bgRef so it doesn't follow the mouse */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1F4035]/60 via-[#1F4035]/45 to-[#0D2D22]/80" />
      </motion.div>

      {/* CSS particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {PARTICLES.map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-[#E8E2D5]"
            style={{
              top: p.top, left: p.left, width: p.size, height: p.size,
              animation: `${p.anim} ${p.dur} ease-in-out ${p.delay} infinite`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
      >
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, letterSpacing: "0.3em" }}
          transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
          className="mb-6 text-xs sm:text-sm uppercase tracking-[0.3em] text-[#E8E2D5]/80 font-medium"
        >
          Moda fitness premium
        </motion.p>

        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: EASE }}
            className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-light text-white leading-[0.9] tracking-tight"
          >
            Energia
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.55, ease: EASE }}
            className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-light italic text-[#E8E2D5] leading-[0.9] tracking-tight"
          >
            que veste
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
          className="mt-8 text-base sm:text-lg text-white/60 max-w-md mx-auto"
        >
          Do treino ao lifestyle — coleções que movem você.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease: EASE }}
          className="mt-10"
        >
          <MagneticLink
            href="/produtos"
            className="inline-flex items-center gap-3 h-14 px-10 rounded-full bg-[#E8E2D5] text-[#1F4035] font-semibold text-sm uppercase tracking-widest hover:bg-white transition-colors duration-300 shadow-2xl"
          >
            Explorar coleção
          </MagneticLink>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-xs uppercase tracking-widest">Rolar</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4 text-white/40" />
        </motion.div>
      </motion.div>
    </section>
  )
}
