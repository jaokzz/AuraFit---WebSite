export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aurafit.com.br"
export const SITE_NAME = "Aura Fit"
export const SITE_TAGLINE = "Energia que veste ⚡"
export const SITE_DESCRIPTION =
  "Moda fitness feminina e masculina premium — do treino ao lifestyle. Iporã do Oeste - SC."

// Números carregados de env — nunca hardcoded no source
export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WA_DEFAULT ?? ""

export const OWNERS = [
  { name: "Leticia", number: process.env.NEXT_PUBLIC_WA_OWNER_1 ?? "" },
  { name: "Deisi",   number: process.env.NEXT_PUBLIC_WA_OWNER_2 ?? "" },
] as const

export const INSTAGRAM = "@ld_aurafit"
export const LOCATION = "Iporã do Oeste - SC"

export const CURRENT_YEAR = new Date().getFullYear()
