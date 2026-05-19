import type { Product } from "@/types/product"
import { OWNERS } from "@/lib/constants"

export function generateWhatsAppLink(
  product: Product,
  size: string,
  color: string,
  ownerNumber: string = OWNERS[0].number
): string {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aurafit.com.br"
  const productUrl = `${siteUrl}/produtos/${product.slug}`

  const price = product.price.toFixed(2).replace(".", ",")

  const message = `Olá! Tenho interesse em um produto da Aura Fit ✨

*${product.name}*

• Tamanho: *${size}*
• Cor: *${color}*
• Valor: *R$ ${price}*

${productUrl}

Poderia confirmar a disponibilidade?`

  return `https://wa.me/${ownerNumber}?text=${encodeURIComponent(message)}`
}

export function generateWhatsAppGeneral(message: string, ownerNumber?: string): string {
  const number = ownerNumber ?? OWNERS[0].number
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
