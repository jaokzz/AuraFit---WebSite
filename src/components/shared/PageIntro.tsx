"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

const EASE = [0.16, 1, 0.3, 1] as const

let hasShown = false

export function PageIntro() {
  const [phase, setPhase] = useState<"intro" | "exit" | "done">(() =>
    hasShown ? "done" : "intro"
  )

  useEffect(() => {
    if (hasShown) {
      setPhase("done")
      return
    }
    hasShown = true
    const t1 = setTimeout(() => setPhase("exit"), 1200)
    const t2 = setTimeout(() => setPhase("done"), 2150)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  if (phase === "done") return null

  return (
    <div className="fixed inset-0 z-[150] pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Top curtain */}
      <motion.div
        animate={{ y: phase === "exit" ? "-100%" : "0%" }}
        transition={{ duration: 0.95, ease: EASE }}
        className="absolute top-0 left-0 right-0 h-1/2 bg-[#1F4035]"
      />
      {/* Bottom curtain */}
      <motion.div
        animate={{ y: phase === "exit" ? "100%" : "0%" }}
        transition={{ duration: 0.95, ease: EASE }}
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#1F4035]"
      />

      {/* Logo centered on split seam */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === "exit" ? 0 : 1 }}
        transition={{ opacity: { duration: phase === "exit" ? 0.25 : 0.7, ease: "easeOut" } }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <motion.span
          initial={{ letterSpacing: "0.08em" }}
          animate={{ letterSpacing: phase === "exit" ? "0.08em" : "0.32em" }}
          transition={{ duration: 1.1, ease: EASE }}
          className="font-display text-4xl md:text-6xl font-light text-[#E8E2D5] uppercase select-none"
        >
          Aura Fit
        </motion.span>
      </motion.div>
    </div>
  )
}
