"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import type { Product } from "@/types/product"

interface ProductCardProps {
  product: Product
  index?: number
}

const EASE = [0.16, 1, 0.3, 1] as const

export function ProductCard({ product, index }: ProductCardProps) {
  const [hovered, setHovered] = useState(false)
  const mainImage = product.images[0]
  const hoverImage = product.images[1] ?? product.images[0]

  // Only preload the first 4 cards — below-the-fold cards use default lazy loading
  const isAboveFold = index !== undefined && index < 4

  const slideX = index !== undefined ? (index % 2 === 0 ? -40 : 40) : 0
  const initial = index !== undefined ? { opacity: 0, x: slideX } : { opacity: 0, y: 24 }
  const animate = index !== undefined ? { opacity: 1, x: 0 } : { opacity: 1, y: 0 }

  return (
    <motion.article
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, ease: EASE, delay: index !== undefined ? (index % 4) * 0.07 : 0 }}
    >
      <Link
        href={`/produtos/${product.slug}`}
        className="group block"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-muted mb-3">
          <Image
            src={mainImage}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            priority={isAboveFold}
            className={`object-cover transition-all duration-700 ease-out ${
              hovered ? "opacity-0 scale-105" : "opacity-100 scale-100"
            }`}
          />
          <Image
            src={hoverImage}
            alt={`${product.name} — vista alternativa`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            aria-hidden={!hovered}
            className={`object-cover transition-all duration-700 ease-out absolute inset-0 ${
              hovered ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && (
              <span
                className="inline-flex items-center h-6 px-2.5 rounded-full bg-[#1F4035] text-white text-[10px] uppercase tracking-widest font-semibold"
                style={{ animation: "badge-pulse 2.4s ease-in-out infinite" }}
              >
                Novo
              </span>
            )}
            {product.originalPrice && (
              <span
                className="inline-flex items-center h-6 px-2.5 rounded-full bg-[#E8E2D5] text-[#1F4035] text-[10px] uppercase tracking-widest font-semibold"
                style={{ animation: "badge-pulse 2.8s ease-in-out 0.4s infinite" }}
              >
                Oferta
              </span>
            )}
          </div>

          {/* Hover overlay + CTA */}
          <motion.div
            initial={false}
            animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 8 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="absolute inset-0 bg-[#1F4035]/85 flex items-end p-3"
          >
            <span className="flex items-center justify-center w-full py-2.5 rounded-lg bg-white text-[#1F4035] text-xs uppercase tracking-widest font-bold">
              Ver produto
            </span>
          </motion.div>
        </div>

        {/* Info */}
        <div className="space-y-1">
          <p className="text-[11px] uppercase tracking-widest text-[#1F4035]/50 dark:text-[#E8E2D5]/40">
            {product.category}
          </p>
          <h3 className="font-display text-lg font-medium text-foreground group-hover:text-[#1F4035] dark:group-hover:text-[#E8E2D5] transition-colors duration-200">
            {product.name}
          </h3>
          <div className="flex items-center gap-2">
            <span className="text-base font-semibold text-foreground">
              R$ {product.price.toFixed(2).replace(".", ",")}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                R$ {product.originalPrice.toFixed(2).replace(".", ",")}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5 pt-1">
            {product.colors.slice(0, 4).map((c) => (
              <div
                key={c.name}
                title={c.name}
                className="h-3 w-3 rounded-full border border-[#1F4035]/20"
                style={{ backgroundColor: c.hex }}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-[10px] text-muted-foreground">+{product.colors.length - 4}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
