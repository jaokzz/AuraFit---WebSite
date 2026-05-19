"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"

const EASE = [0.16, 1, 0.3, 1] as const

const collections = [
  {
    title: "Refúgio Inverno '26",
    subtitle: "Calor que abraça",
    image: "https://images.unsplash.com/photo-1646909876562-9a00dab98e65?w=800&h=1000&fit=crop&q=85",
    href: "/produtos",
    span: "lg:col-span-2 lg:row-span-2",
    aspect: "aspect-[3/4] lg:aspect-auto",
  },
  {
    title: "Vanilla Ice",
    subtitle: "Neutros que dizem tudo",
    image: "https://images.unsplash.com/photo-1653317355533-e3fef872a59c?w=600&h=500&fit=crop&q=85",
    href: "/produtos",
    span: "",
    aspect: "aspect-[4/3]",
  },
  {
    title: "Running Series",
    subtitle: "Feito para voar",
    image: "https://images.unsplash.com/photo-1590042143662-7cba10c44773?w=600&h=500&fit=crop&q=85",
    href: "/produtos",
    span: "",
    aspect: "aspect-[4/3]",
  },
]

export function Collections() {
  return (
    /* ── Creme — alterna com verde ── */
    <section className="py-24 md:py-32 bg-[#FAFAF7] dark:bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-12 text-center"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[#1F4035]/50 dark:text-[#E8E2D5]/40 mb-3">
            Coleções
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-[#1F4035] dark:text-[#E8E2D5]">
            Para cada momento
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 gap-4 lg:h-[640px]">
          {collections.map((col, i) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}
              className={col.span}
            >
              <Link href={col.href} className="group block h-full">
                <div className={`relative ${col.aspect} h-full overflow-hidden rounded-2xl`}>
                  <Image
                    src={col.image}
                    alt={col.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  {/* Verde no overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D2D22]/80 via-[#1F4035]/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 p-6">
                    <p className="text-xs uppercase tracking-[0.2em] text-[#E8E2D5]/80 mb-1">
                      {col.subtitle}
                    </p>
                    <h3 className="font-display text-xl md:text-2xl font-medium text-white">
                      {col.title}
                    </h3>
                    <span className="mt-3 inline-block text-xs text-[#E8E2D5]/70 uppercase tracking-widest translate-x-0 group-hover:translate-x-1 transition-transform duration-300">
                      Ver peças →
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
