"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ProductCard } from "@/components/product/ProductCard"
import { getFeaturedProducts } from "@/lib/products"

const EASE = [0.16, 1, 0.3, 1] as const

export function ProductGrid() {
  const featured = getFeaturedProducts().slice(0, 8)

  return (
    <section className="py-24 md:py-32 bg-[#FAFAF7] dark:bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-12 flex items-end justify-between"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#1F4035]/50 dark:text-[#E8E2D5]/40 mb-3">
              Mais vendidos
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-[#1F4035] dark:text-[#E8E2D5]">
              Favoritos da semana
            </h2>
          </div>
          <Link
            href="/produtos"
            className="hidden md:inline-flex text-sm font-medium text-[#1F4035]/60 dark:text-[#E8E2D5]/50 hover:text-[#1F4035] dark:hover:text-[#E8E2D5] transition-colors underline-offset-4 hover:underline"
          >
            Catálogo completo →
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mt-14 text-center md:hidden"
        >
          <Link
            href="/produtos"
            className="inline-flex items-center justify-center h-12 px-8 rounded-full border border-[#1F4035] text-[#1F4035] dark:border-[#E8E2D5] dark:text-[#E8E2D5] text-sm font-semibold uppercase tracking-widest hover:bg-[#1F4035] hover:text-white dark:hover:bg-[#E8E2D5] dark:hover:text-[#1F4035] transition-colors duration-300"
          >
            Ver catálogo completo
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
