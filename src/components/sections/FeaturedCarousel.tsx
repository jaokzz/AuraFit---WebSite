"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"

const EASE = [0.16, 1, 0.3, 1] as const

const slides = [
  {
    image: "https://images.unsplash.com/photo-1637315041242-b7684c2b1bcf?w=900&h=1125&fit=crop&q=85",
    collection: "Vanilla Ice",
    subtitle: "Paleta neutra para quem não precisa gritar.",
    cta: "Descobrir",
    href: "/produtos",
  },
  {
    image: "https://images.unsplash.com/photo-1647628632602-99542ede0930?w=900&h=1125&fit=crop&q=85",
    collection: "Refúgio Inverno '26",
    subtitle: "Aquece. Protege. Impressiona.",
    cta: "Ver coleção",
    href: "/produtos",
  },
  {
    image: "https://images.unsplash.com/photo-1591343396439-33c6b5dcbce9?w=900&h=1125&fit=crop&q=85",
    collection: "Yoga Premium",
    subtitle: "Presença antes mesmo de começar.",
    cta: "Explorar",
    href: "/produtos",
  },
  {
    image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=900&h=1125&fit=crop&q=85",
    collection: "Essenciais Masc.",
    subtitle: "Do treino à rua, sem parar.",
    cta: "Ver looks",
    href: "/produtos",
  },
]

export function FeaturedCarousel() {
  const autoplay = useRef(Autoplay({ delay: 4000, stopOnInteraction: false }))
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" }, [autoplay.current])
  const [selectedIndex, setSelectedIndex] = useState(0)

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on("select", onSelect)
    return () => { emblaApi.off("select", onSelect) }
  }, [emblaApi, onSelect])

  return (
    <section
      className="py-24 md:py-32 bg-[#1F4035]"
      onMouseEnter={() => autoplay.current.stop()}
      onMouseLeave={() => autoplay.current.play()}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-12 flex items-end justify-between"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#E8E2D5]/50 mb-3">Destaques</p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-white">
              Coleções em destaque
            </h2>
          </div>
          <Link
            href="/produtos"
            className="hidden md:inline-flex text-sm font-medium text-[#E8E2D5]/60 hover:text-[#E8E2D5] transition-colors underline-offset-4 hover:underline"
          >
            Ver todas →
          </Link>
        </motion.div>

        {/* Carousel */}
        <div className="overflow-hidden rounded-2xl" ref={emblaRef}>
          <div className="flex gap-4">
            {slides.map((slide, i) => (
              <div
                key={i}
                className="relative flex-[0_0_80%] sm:flex-[0_0_55%] md:flex-[0_0_40%] lg:flex-[0_0_30%] min-w-0"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl group">
                  <Image
                    src={slide.image}
                    alt={slide.collection}
                    fill
                    sizes="(max-width: 640px) 80vw, (max-width: 1024px) 55vw, 30vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D2D22]/90 via-[#1F4035]/20 to-transparent group-hover:from-[#0D2D22]/95 transition-all duration-500" />
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 p-6"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, margin: "-40px" }}
                    transition={{ duration: 0.6, ease: EASE }}
                  >
                    <p className="text-xs uppercase tracking-widest text-[#E8E2D5]/70 mb-2">
                      {slide.subtitle}
                    </p>
                    <h3 className="font-display text-2xl font-medium text-white mb-4">
                      {slide.collection}
                    </h3>
                    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                      <Link
                        href={slide.href}
                        className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-medium text-[#E8E2D5] border border-[#E8E2D5]/30 px-4 py-2 rounded-full hover:bg-[#E8E2D5] hover:text-[#1F4035] transition-colors duration-200"
                      >
                        {slide.cta}
                      </Link>
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Now playing + Dots */}
        <div className="mt-6 flex flex-col items-center gap-4">
          <AnimatePresence mode="wait">
            <motion.p
              key={selectedIndex}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="text-xs tracking-widest text-[#E8E2D5]/40 uppercase"
            >
              {slides[selectedIndex].collection}
            </motion.p>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-2" role="tablist">
            {slides.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === selectedIndex}
                aria-label={`Slide ${i + 1}`}
                onClick={() => emblaApi?.scrollTo(i)}
                className="group relative h-1 rounded-full overflow-hidden transition-all duration-300"
                style={{ width: i === selectedIndex ? 32 : 16 }}
              >
                <span className="absolute inset-0 bg-white/20 rounded-full" />
                {i === selectedIndex && (
                  <motion.span
                    layoutId="carousel-dot"
                    className="absolute inset-0 bg-[#E8E2D5] rounded-full"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
