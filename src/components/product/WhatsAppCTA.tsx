"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Check, ExternalLink, ChevronDown } from "lucide-react"
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon"
import { generateWhatsAppLink } from "@/lib/whatsapp"
import { OWNERS } from "@/lib/constants"
import type { Product, ProductSize, ProductColor } from "@/types/product"

type CTAState = "idle" | "select" | "loading" | "success"

const EASE = [0.16, 1, 0.3, 1] as const

interface WhatsAppCTAProps {
  product: Product
  selectedSize: ProductSize | null
  selectedColor: ProductColor
  onSizeError: () => void
}

export function WhatsAppCTA({ product, selectedSize, selectedColor, onSizeError }: WhatsAppCTAProps) {
  const [state, setState] = useState<CTAState>("idle")

  const handleClick = () => {
    if (!selectedSize) { onSizeError(); return }
    setState("select")
  }

  const handleOwnerSelect = (ownerNumber: string) => {
    setState("loading")
    setTimeout(() => {
      const link = generateWhatsAppLink(product, selectedSize!, selectedColor.name, ownerNumber)
      window.open(link, "_blank", "noopener,noreferrer")
      setState("success")
      setTimeout(() => setState("idle"), 3000)
    }, 500)
  }

  const handleDismiss = () => setState("idle")

  return (
    <div className="relative">
      {/* Main button */}
      <motion.button
        whileHover={state === "idle" ? { scale: 1.015 } : {}}
        whileTap={state === "idle" ? { scale: 0.975 } : {}}
        onClick={handleClick}
        disabled={state === "loading" || state === "success"}
        aria-label="Continuar compra no WhatsApp"
        className="relative w-full h-16 rounded-2xl flex items-center justify-center gap-3 font-semibold text-sm uppercase tracking-widest overflow-hidden transition-colors duration-300 disabled:cursor-not-allowed"
        style={{
          background:
            state === "success"
              ? "#22c55e"
              : state === "select"
                ? "#2D5A4A"
                : "#1F4035",
          color: "white",
        }}
      >
        {/* Animated shimmer on hover */}
        {state === "idle" && (
          <motion.span
            initial={{ x: "-100%", opacity: 0 }}
            whileHover={{ x: "100%", opacity: [0, 0.15, 0] }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="absolute inset-0 bg-white"
          />
        )}

        <AnimatePresence mode="wait">
          {state === "idle" && (
            <motion.span
              key="idle"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-3"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Continuar no WhatsApp
              <ExternalLink className="h-3.5 w-3.5 opacity-60" />
            </motion.span>
          )}
          {state === "select" && (
            <motion.span
              key="select"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2"
            >
              <ChevronDown className="h-4 w-4" />
              Escolha o atendimento
            </motion.span>
          )}
          {state === "loading" && (
            <motion.span
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-3"
            >
              <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              Abrindo WhatsApp...
            </motion.span>
          )}
          {state === "success" && (
            <motion.span
              key="success"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="flex items-center gap-2"
            >
              <Check className="h-5 w-5" />
              WhatsApp aberto!
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Owner selector dropdown */}
      <AnimatePresence>
        {state === "select" && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-30"
              onClick={handleDismiss}
            />

            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.97 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="absolute bottom-[calc(100%+12px)] left-0 right-0 z-40 bg-white dark:bg-[#111] border border-border rounded-2xl overflow-hidden shadow-2xl"
            >
              <p className="px-5 py-3 text-[11px] uppercase tracking-widest text-muted-foreground border-b border-border">
                Falar com quem?
              </p>
              {OWNERS.map((owner, i) => (
                <motion.button
                  key={owner.number}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, ease: EASE, duration: 0.25 }}
                  onClick={() => handleOwnerSelect(owner.number)}
                  className="w-full flex items-center gap-4 px-5 py-4 hover:bg-muted transition-colors duration-150 text-left group"
                >
                  {/* Avatar */}
                  <div className="h-10 w-10 rounded-full bg-[#1F4035]/10 dark:bg-[#E8E2D5]/10 flex items-center justify-center flex-shrink-0">
                    <span className="font-display text-base font-semibold text-[#1F4035] dark:text-[#E8E2D5]">
                      {owner.name[0]}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-foreground">{owner.name}</p>
                    <p className="text-xs text-muted-foreground">Atendimento Aura Fit</p>
                  </div>
                  <WhatsAppIcon className="h-4 w-4 text-[#1F4035] dark:text-[#E8E2D5] opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
                </motion.button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <p className="text-center text-xs text-muted-foreground mt-3">
        Atendimento rápido · Sem compromisso
      </p>
    </div>
  )
}
