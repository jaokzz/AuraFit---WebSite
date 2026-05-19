"use client"

import { useState, useCallback, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { WhatsAppCTA } from "@/components/product/WhatsAppCTA"
import type { Product, ProductColor, ProductSize } from "@/types/product"

const EASE = [0.16, 1, 0.3, 1] as const

interface ProductDetailProps {
  product: Product
}

export function ProductDetail({ product }: ProductDetailProps) {
  const autoplayRef = useRef(Autoplay({ delay: 4000, stopOnInteraction: true }))
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [autoplayRef.current])
  const [selectedIndex, setSelectedIndex] = useState(0)

  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null)
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0])
  const [sizeError, setSizeError] = useState(false)

  const currentImages = selectedColor.images.length > 0 ? selectedColor.images : product.images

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

  const handleSizeError = () => {
    setSizeError(true)
    setTimeout(() => setSizeError(false), 3000)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
        <span>/</span>
        <Link href="/produtos" className="hover:text-foreground transition-colors">Coleção</Link>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Gallery */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="relative">
            <div
              className="overflow-hidden rounded-2xl bg-muted"
              ref={emblaRef}
              onMouseEnter={() => autoplayRef.current.stop()}
              onMouseLeave={() => autoplayRef.current.play()}
            >
              <div className="flex">
                {currentImages.map((img, i) => (
                  <div key={i} className="flex-[0_0_100%] min-w-0 relative aspect-[3/4]">
                    <Image
                      src={img}
                      alt={`${product.name} — foto ${i + 1}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                      priority={i === 0}
                    />
                  </div>
                ))}
              </div>
            </div>

            {currentImages.length > 1 && (
              <>
                <button
                  onClick={() => emblaApi?.scrollPrev()}
                  aria-label="Imagem anterior"
                  className="absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 flex items-center justify-center rounded-full bg-white/90 dark:bg-black/60 backdrop-blur-sm shadow-md hover:bg-white dark:hover:bg-black/80 transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => emblaApi?.scrollNext()}
                  aria-label="Próxima imagem"
                  className="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 flex items-center justify-center rounded-full bg-white/90 dark:bg-black/60 backdrop-blur-sm shadow-md hover:bg-white dark:hover:bg-black/80 transition-colors"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {currentImages.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => emblaApi?.scrollTo(i)}
                      aria-label={`Foto ${i + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === selectedIndex ? "w-6 bg-white" : "w-1.5 bg-white/50"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {currentImages.length > 1 && (
            <div className="flex gap-2 mt-3">
              {currentImages.map((img, i) => (
                <button
                  key={i}
                  onClick={() => emblaApi?.scrollTo(i)}
                  aria-label={`Ver foto ${i + 1}`}
                  className={`relative h-20 w-16 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all duration-200 ${
                    i === selectedIndex
                      ? "border-[#1F4035] dark:border-[#E8E2D5]"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" sizes="64px" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product info */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <div className="flex gap-2 mb-4">
            {product.isNew && (
              <Badge className="bg-[#1F4035] text-white text-xs uppercase tracking-widest">Novo</Badge>
            )}
            {product.originalPrice && (
              <Badge variant="destructive" className="text-xs uppercase tracking-widest">Oferta</Badge>
            )}
          </div>

          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
            {product.category} · {product.gender}
          </p>

          <h1 className="font-display text-3xl md:text-4xl font-medium text-foreground mb-4">
            {product.name}
          </h1>

          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-2xl font-bold text-foreground">
              R$ {product.price.toFixed(2).replace(".", ",")}
            </span>
            {product.originalPrice && (
              <span className="text-base text-muted-foreground line-through">
                R$ {product.originalPrice.toFixed(2).replace(".", ",")}
              </span>
            )}
          </div>

          <p className="text-muted-foreground leading-relaxed mb-8">{product.description}</p>

          {/* Color selector */}
          <div className="mb-6">
            <p className="text-sm font-semibold text-foreground mb-3">
              Cor:{" "}
              <span className="font-normal text-muted-foreground">{selectedColor.name}</span>
            </p>
            <div className="flex gap-3" role="group" aria-label="Selecionar cor">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => { setSelectedColor(color); setSelectedIndex(0) }}
                  aria-label={color.name}
                  aria-pressed={selectedColor.name === color.name}
                  title={color.name}
                  className={`relative h-10 w-10 rounded-full border-2 transition-all duration-200 ${
                    selectedColor.name === color.name
                      ? "border-[#1F4035] dark:border-[#E8E2D5] scale-110 shadow-md"
                      : "border-border hover:border-foreground/40 hover:scale-105"
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
          </div>

          {/* Size selector */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <p className={`text-sm font-semibold ${sizeError ? "text-red-500" : "text-foreground"}`}>
                {sizeError ? "⚠ Selecione um tamanho" : "Tamanho"}
                {selectedSize && !sizeError && (
                  <span className="font-normal text-muted-foreground ml-1">{selectedSize}</span>
                )}
              </p>
            </div>
            <motion.div
              animate={sizeError ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Selecionar tamanho"
            >
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => { setSelectedSize(size); setSizeError(false) }}
                  aria-pressed={selectedSize === size}
                  className={`h-11 min-w-[48px] px-4 rounded-full text-sm font-medium border-2 transition-all duration-200 ${
                    selectedSize === size
                      ? "bg-[#1F4035] text-white border-[#1F4035] dark:bg-[#E8E2D5] dark:text-[#1F4035] dark:border-[#E8E2D5]"
                      : sizeError
                        ? "border-red-300 text-foreground hover:border-red-500"
                        : "border-border text-foreground hover:border-[#1F4035] dark:hover:border-[#E8E2D5] hover:scale-105"
                  }`}
                >
                  {size}
                </button>
              ))}
            </motion.div>
          </div>

          {/* WhatsApp CTA with owner selection */}
          <WhatsAppCTA
            product={product}
            selectedSize={selectedSize}
            selectedColor={selectedColor}
            onSizeError={handleSizeError}
          />

          {/* Details accordion */}
          <div className="mt-8">
            <Accordion multiple>
              {product.composition && (
                <AccordionItem value="composition">
                  <AccordionTrigger className="text-sm font-semibold">Composição</AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground">
                    {product.composition}
                  </AccordionContent>
                </AccordionItem>
              )}
              {product.care && product.care.length > 0 && (
                <AccordionItem value="care">
                  <AccordionTrigger className="text-sm font-semibold">Cuidados</AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-1">
                      {product.care.map((c, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-muted-foreground flex-shrink-0" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              )}
              <AccordionItem value="shipping">
                <AccordionTrigger className="text-sm font-semibold">Entrega</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  Após confirmar o pedido via WhatsApp, informamos prazos e formas de envio para a sua região.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
