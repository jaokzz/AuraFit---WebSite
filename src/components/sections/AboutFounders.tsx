"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"

const EASE = [0.16, 1, 0.3, 1] as const

export function AboutFounders() {
  return (
    <section className="py-32 md:py-40 bg-[#1F4035] overflow-hidden">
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
            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
              className="absolute -bottom-6 -right-6 bg-[#E8E2D5] text-[#1F4035] rounded-2xl p-6 max-w-[200px] shadow-2xl"
            >
              <p className="font-display text-3xl font-semibold leading-none">2</p>
              <p className="text-xs uppercase tracking-widest mt-1 font-medium opacity-70">
                anos de história
              </p>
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
