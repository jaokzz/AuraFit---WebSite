"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef } from "react"
import { motion, useInView, animate } from "framer-motion"

const EASE = [0.16, 1, 0.3, 1] as const

const stats = [
  { value: 2, suffix: "", label: "Anos de história" },
  { value: 500, suffix: "+", label: "Clientes felizes" },
  { value: 7, suffix: "", label: "Marcas parceiras" },
]

function StatCounter({ value, suffix, label, active }: { value: number; suffix: string; label: string; active: boolean }) {
  const numRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!active || !numRef.current) return
    const controls = animate(0, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => {
        if (numRef.current) numRef.current.textContent = Math.floor(v).toString()
      },
    })
    return () => controls.stop()
  }, [active, value])

  return (
    <div className="text-center">
      <p className="font-display text-2xl font-semibold text-[#1F4035] leading-none">
        <span ref={numRef}>0</span>
        <span>{suffix}</span>
      </p>
      <p className="text-[10px] uppercase tracking-widest mt-1 font-medium text-[#1F4035]/60">
        {label}
      </p>
    </div>
  )
}

export function AboutFounders() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section ref={sectionRef} className="py-32 md:py-40 bg-[#1F4035] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -48 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: EASE }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1767605785194-dfc2c64635cb?w=800&h=1000&fit=crop&q=85"
                alt="Fundadores da Aura Fit"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F4035]/30 to-transparent" />
            </div>

            {/* Stats card */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
              className="absolute -bottom-6 -right-6 bg-[#E8E2D5] rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex gap-8">
                {stats.map((s) => (
                  <StatCounter key={s.label} {...s} active={inView} />
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 48 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#E8E2D5]/60 mb-6">
              Nossa história
            </p>

            <h2 className="font-display text-4xl md:text-5xl font-light text-[#E8E2D5] leading-tight mb-8">
              Nascemos em Iporã do Oeste para conquistar o Brasil.
            </h2>

            <blockquote className="border-l-2 border-[#E8E2D5]/30 pl-6 mb-8">
              <p className="font-display text-xl md:text-2xl italic font-light text-[#E8E2D5]/80 leading-relaxed">
                &ldquo;Acreditamos que roupa de treino deve te fazer sentir poderosa antes mesmo
                de chegar na academia.&rdquo;
              </p>
            </blockquote>

            <p className="text-[#E8E2D5]/70 leading-relaxed mb-10">
              A Aura Fit nasceu da vontade de unir moda e movimento. Desenvolvemos cada peça
              pensando em quem treina com intensidade, mas não abre mão do estilo. Do interior
              de Santa Catarina para o mundo.
            </p>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/sobre"
                className="inline-flex items-center gap-2 h-12 px-8 rounded-full border-2 border-white/30 text-white text-sm font-semibold uppercase tracking-widest hover:bg-[#E8E2D5] hover:text-[#1F4035] hover:border-[#E8E2D5] transition-all duration-300"
              >
                Conheça nossa história
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
