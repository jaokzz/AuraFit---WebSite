"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ShaderCanvas } from "@/components/ui/animated-shader-hero"

const EASE = [0.16, 1, 0.3, 1] as const

const words = ["Feita", "pra", "te", "mover."]

export function ManifestoSection() {
  return (
    <section className="relative h-screen overflow-hidden flex items-center justify-center bg-black">
      {/* WebGL shader canvas */}
      <ShaderCanvas className="absolute inset-0 w-full h-full object-cover" />

      {/* Dark green tint overlay — blends shader with AuraFit palette */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, rgba(13,45,34,0.72) 0%, rgba(8,24,18,0.6) 100%)" }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-radial-[ellipse_at_center] from-transparent via-transparent to-black/60 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto select-none">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.6em" }}
          whileInView={{ opacity: 1, letterSpacing: "0.35em" }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.1, ease: EASE }}
          className="mb-8 text-[10px] sm:text-xs uppercase tracking-[0.35em] text-[#E8E2D5]/50 font-medium"
        >
          Manifesto Aura Fit
        </motion.p>

        {/* Split-word headline */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-0 mb-4">
          {words.map((word, i) => (
            <div key={word} className="overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.3 + i * 0.1, ease: EASE }}
                className="inline-block font-display text-[clamp(3.5rem,10vw,8rem)] font-light text-white leading-[0.9] tracking-tight"
              >
                {word}
              </motion.span>
            </div>
          ))}
        </div>

        {/* Italic accent line */}
        <div className="overflow-hidden mb-10">
          <motion.p
            initial={{ y: "100%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.75, ease: EASE }}
            className="font-display text-[clamp(1.25rem,3.5vw,2.5rem)] font-light italic text-[#E8E2D5]/70 tracking-tight"
          >
            Do treino à vida — isso é Aura Fit.
          </motion.p>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 1.1, ease: EASE }}
        >
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/produtos"
              className="inline-flex items-center gap-3 h-12 px-8 rounded-full border border-[#E8E2D5]/30 text-[#E8E2D5] text-xs font-semibold uppercase tracking-widest hover:bg-[#E8E2D5] hover:text-[#1F4035] hover:border-[#E8E2D5] backdrop-blur-sm transition-all duration-300"
            >
              Explorar coleção
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom gradient fade into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#FAFAF7] to-transparent pointer-events-none" />
    </section>
  )
}
