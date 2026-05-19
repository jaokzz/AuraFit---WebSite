"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"

const EASE = [0.16, 1, 0.3, 1] as const

const timeline = [
  { year: "2022", title: "O começo", desc: "Nascemos em Iporã do Oeste com a vontade de criar roupa fitness que fosse além da academia." },
  { year: "2023", title: "Primeira coleção", desc: "Lançamos a coleção 'Raiz' — 6 peças, esgotadas em 72h. A Aura estava encontrando seu público." },
  { year: "2024", title: "Vanilla Ice", desc: "A paleta neutra que virou identidade. Parceria com atletas locais e presença crescente no Instagram." },
  { year: "2025", title: "Refúgio", desc: "Nossa coleção de inverno mais completa. Do funcional ao editorial, sempre com o nosso verde floresta." },
  { year: "2026", title: "O futuro", desc: "Expansão de linha masculina, e-commerce premium e a nossa maior coleção de verão." },
]

const values = [
  { title: "Movimento", desc: "Cada peça é testada em treino real antes de chegar ao catálogo." },
  { title: "Qualidade", desc: "Tecidos premium, costuras planas e acabamento que dura tanto quanto a sua motivação." },
  { title: "Identidade", desc: "Moda que não grita — sussurra estilo com cada detalhe." },
]

export function AboutContent() {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1600&h=900&fit=crop&q=90"
            alt="Fundadores da Aura Fit"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#E8E2D5]/60 mb-4">Nossa história</p>
            <h1 className="font-display text-5xl md:text-7xl font-light text-white max-w-2xl leading-tight">
              Do interior de SC para o Brasil inteiro.
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              <blockquote className="font-display text-3xl md:text-4xl font-light italic text-[#1F4035] dark:text-[#E8E2D5] leading-relaxed mb-8">
                &ldquo;Queríamos criar roupa que te fizesse sentir poderosa antes mesmo de chegar na academia.&rdquo;
              </blockquote>
              <p className="text-muted-foreground leading-relaxed text-lg">
                A Aura Fit nasceu de uma paixão por movimento e a frustração com roupas de treino que não faziam jus ao esforço. Somos de Iporã do Oeste - SC, mas nosso sonho sempre foi maior que o interior.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EASE }}
              className="relative aspect-square rounded-2xl overflow-hidden"
            >
              <Image
                src="https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=700&h=700&fit=crop&q=85"
                alt="Equipe Aura Fit"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>
  
      {/* Values */}
      <section className="py-24 bg-[#F0EDE6] dark:bg-[#0F0F0F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
            className="text-center mb-16"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3">Valores</p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-foreground">
              O que nos move
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}
                className="bg-white dark:bg-[#111] rounded-2xl p-8 border border-border"
              >
                <span className="font-mono text-xs text-muted-foreground mb-4 block">0{i + 1}</span>
                <h3 className="font-display text-2xl font-medium text-foreground mb-3">{v.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-[#1F4035]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
            className="text-center mb-16"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#E8E2D5]/50 mb-3">Jornada</p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#E8E2D5]">
              Cada passo importa
            </h2>
          </motion.div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-[#E8E2D5]/20" />
            <div className="space-y-12">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}
                  className="flex gap-8 items-start pl-4"
                >
                  <div className="relative flex-shrink-0">
                    <div className="h-3 w-3 rounded-full bg-[#E8E2D5] mt-1 relative z-10" />
                  </div>
                  <div>
                    <span className="font-mono text-xs text-[#E8E2D5]/50 mb-1 block">{item.year}</span>
                    <h3 className="font-display text-xl font-medium text-[#E8E2D5] mb-2">{item.title}</h3>
                    <p className="text-[#E8E2D5]/60 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-background text-center">
        <div className="max-w-2xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-light text-foreground mb-6">
              Faça parte dessa história
            </h2>
            <p className="text-muted-foreground mb-10">
              Cada peça que você veste é parte da nossa jornada. Explore a coleção.
            </p>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/produtos"
                className="inline-flex items-center justify-center h-14 px-10 rounded-full bg-[#1F4035] text-[#E8E2D5] font-semibold text-sm uppercase tracking-widest hover:bg-[#2D5A4A] transition-colors duration-300"
              >
                Explorar coleção
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
