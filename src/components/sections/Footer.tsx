import Link from "next/link"
import { MapPin } from "lucide-react"
import { Logo } from "@/components/shared/Logo"
import { InstagramIcon } from "@/components/shared/InstagramIcon"
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon"
import { INSTAGRAM, LOCATION, WHATSAPP_NUMBER, SITE_TAGLINE } from "@/lib/constants"
import { generateWhatsAppGeneral } from "@/lib/whatsapp"

const navLinks = [
  { href: "/produtos", label: "Coleção" },
  { href: "/sobre", label: "Nossa história" },
]

export function Footer() {
  const whatsappLink = generateWhatsAppGeneral("Olá! Gostaria de saber mais sobre a Aura Fit ✨")

  return (
    <footer>
      {/* WhatsApp CTA — Verde Aura */}
      <div className="bg-[#1F4035]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="font-display text-3xl md:text-4xl font-light text-white mb-2">
              Ficou com dúvidas?
            </h3>
            <p className="text-white/50 text-sm">
              Nossa equipe responde em minutos no WhatsApp.
            </p>
          </div>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 inline-flex items-center gap-3 h-14 px-8 rounded-full bg-[#E8E2D5] text-[#1F4035] font-semibold text-sm uppercase tracking-widest hover:bg-white transition-colors duration-300 shadow-xl"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Falar no WhatsApp
          </a>
        </div>
      </div>

      {/* Main footer — Verde ainda mais escuro */}
      <div className="bg-[#0D2D22]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-[#1F4035]">
            {/* Brand */}
            <div>
              <Logo inverted size="md" />
              <p className="mt-4 text-sm text-white/40 leading-relaxed max-w-xs">
                {SITE_TAGLINE} — Moda fitness premium do treino ao lifestyle.
              </p>
              <div className="flex items-center gap-2 mt-4">
                <MapPin className="h-3.5 w-3.5 text-white/25 flex-shrink-0" />
                <span className="text-xs text-white/30">{LOCATION}</span>
              </div>
            </div>

            {/* Links */}
            <div>
              <p className="text-[10px] uppercase tracking-widest text-white/25 mb-5">Navegação</p>
              <ul className="space-y-3">
                {navLinks.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-sm text-white/50 hover:text-[#E8E2D5] transition-colors duration-200"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social */}
            <div>
              <p className="text-[10px] uppercase tracking-widest text-white/25 mb-5">Redes sociais</p>
              <div className="flex flex-col gap-4">
                <a
                  href={`https://instagram.com/${INSTAGRAM.replace("@", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-sm text-white/50 hover:text-[#E8E2D5] transition-colors duration-200"
                >
                  <InstagramIcon className="h-4 w-4" />
                  {INSTAGRAM}
                </a>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-sm text-white/50 hover:text-[#E8E2D5] transition-colors duration-200"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/20">
              © {new Date().getFullYear()} Aura Fit. Todos os direitos reservados.
            </p>
            <p className="text-xs text-white/15">{LOCATION}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
