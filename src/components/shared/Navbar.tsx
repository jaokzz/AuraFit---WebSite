"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, MessageCircle } from "lucide-react"
import { Logo } from "./Logo"
import { ThemeToggle } from "./ThemeToggle"
import { InstagramIcon } from "./InstagramIcon"
import { cn } from "@/lib/utils"
import { INSTAGRAM, WHATSAPP_NUMBER } from "@/lib/constants"

const navLinks = [
  { href: "/produtos", label: "Coleção" },
  { href: "/sobre", label: "Nossa história" },
]

const EASE = [0.16, 1, 0.3, 1] as const

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === "/"

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden"
    else document.body.style.overflow = ""
    return () => { document.body.style.overflow = "" }
  }, [mobileOpen])

  const opaque = scrolled || !isHome

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          opaque ? "border-b border-[#2D5A4A]/40 backdrop-blur-xl" : "border-b border-transparent"
        )}
        style={{
          background: opaque ? "rgba(31, 64, 53, 0.96)" : "transparent",
        }}
      >
        <nav
          aria-label="Navegação principal"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
        >
          <Logo inverted />

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8" role="list">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-sm font-medium text-white/70 hover:text-[#E8E2D5] transition-colors duration-200 relative group"
                >
                  {label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#E8E2D5] group-hover:w-full transition-all duration-300 ease-out" />
                </Link>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <a
              href={`https://instagram.com/${INSTAGRAM.replace("@", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Aura Fit"
              className="hidden md:flex h-9 w-9 items-center justify-center rounded-full text-white/60 hover:text-[#E8E2D5] hover:bg-white/10 transition-colors duration-200"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp da Aura Fit"
              className="hidden md:flex h-9 w-9 items-center justify-center rounded-full text-white/60 hover:text-[#E8E2D5] hover:bg-white/10 transition-colors duration-200"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <ThemeToggle />
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={mobileOpen}
              className="md:hidden h-9 w-9 flex items-center justify-center rounded-full text-white hover:bg-white/10 transition-colors"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: EASE }}
              className="fixed right-0 top-0 bottom-0 z-50 w-80 bg-[#1F4035] border-l border-[#2D5A4A] flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-[#2D5A4A]">
                <Logo inverted size="sm" />
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Fechar menu"
                  className="h-9 w-9 flex items-center justify-center rounded-full text-white hover:bg-white/10 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 p-6">
                <ul className="space-y-1" role="list">
                  {navLinks.map(({ href, label }, i) => (
                    <motion.li
                      key={href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06 + 0.1, ease: EASE, duration: 0.4 }}
                    >
                      <Link
                        href={href}
                        onClick={() => setMobileOpen(false)}
                        className="block py-3 px-4 rounded-lg text-base font-medium text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                      >
                        {label}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="p-6 border-t border-[#2D5A4A] flex items-center gap-4">
                <a
                  href={`https://instagram.com/${INSTAGRAM.replace("@", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-white/20 text-white/80 hover:bg-white/10 transition-colors text-sm font-medium"
                >
                  <InstagramIcon className="h-4 w-4" />
                  Instagram
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#E8E2D5] text-[#1F4035] hover:bg-white transition-colors text-sm font-semibold"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
