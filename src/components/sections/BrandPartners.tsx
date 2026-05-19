"use client"

import Image from "next/image"
import { motion } from "framer-motion"

const EASE = [0.16, 1, 0.3, 1] as const

const logos = [
  { src: "/logos/runmore.png",     alt: "Run More"     },
  { src: "/logos/live.png",        alt: "Live!"        },
  { src: "/logos/lupo.png",        alt: "Lupo"         },
  { src: "/logos/fila.png",        alt: "Fila"         },
  { src: "/logos/underarmour.png", alt: "Under Armour" },
  { src: "/logos/olympikus.png",   alt: "Olympikus"    },
  { src: "/logos/adidas.png",      alt: "Adidas"       },
]

export function BrandPartners() {
  return (
    <section
      className="overflow-hidden"
      style={{ backgroundColor: "#f5f0e8" }}
    >
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 md:pt-32 pb-16">
        <div className="flex items-end justify-between gap-12">

          {/* Left: display title + script overlay */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="relative flex-shrink-0 pb-2"
          >
            <div>
              <p className="font-display text-[3rem] sm:text-[4rem] md:text-[5rem] font-semibold text-[#0a0a0a] uppercase leading-[0.88] tracking-tight">
                MARCAS
              </p>
              <p className="font-display text-[3rem] sm:text-[4rem] md:text-[5rem] font-semibold text-[#0a0a0a] uppercase leading-[0.88] tracking-tight">
                &amp;PARCEIRAS
              </p>
            </div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 0.88, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, delay: 0.22, ease: EASE }}
              aria-hidden="true"
              className="absolute top-[-0.25rem] left-[-0.25rem] font-script text-[4.5rem] sm:text-[6rem] md:text-[8rem] text-[#1a3a2a] leading-none select-none pointer-events-none whitespace-nowrap"
              style={{ transform: "rotate(-5deg)", transformOrigin: "left center" }}
            >
              Parcerias
            </motion.span>
          </motion.div>

          {/* Right: subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
            className="hidden lg:block max-w-[260px] text-sm text-[#0a0a0a]/50 leading-relaxed"
          >
            Vestimos quem move o Brasil. Nossas peças são desenvolvidas com as melhores marcas do fitness nacional.
          </motion.p>
        </div>
      </div>

      {/* Single marquee strip */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: EASE }}
        className="pb-24 md:pb-32"
      >
        {/* overflow clip */}
        <div style={{ overflow: "hidden" }}>
          {/* inner track: list × 2 for seamless loop */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              animation: "marquee 35s linear infinite",
              width: "max-content",
            }}
          >
            {[...logos, ...logos].map((logo, i) => (
              <div
                key={i}
                style={{ margin: "0 40px", flexShrink: 0, display: "flex", alignItems: "center" }}
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={160}
                  height={64}
                  className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                  style={{
                    height: 64,
                    width: "auto",
                    objectFit: "contain",
                    mixBlendMode: "multiply",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
