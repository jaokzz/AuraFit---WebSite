export type ProductSize = "PP" | "P" | "M" | "G" | "GG"
export type ProductGender = "feminino" | "masculino" | "unissex"
export type ProductCategory = "tops" | "leggings" | "conjuntos" | "shorts" | "jaquetas" | "acessorios"

export interface ProductColor {
  name: string
  hex: string
  images: string[]
}

export interface Product {
  id: string
  slug: string
  name: string
  description: string
  shortDescription: string
  price: number
  originalPrice?: number
  category: ProductCategory
  gender: ProductGender
  sizes: ProductSize[]
  colors: ProductColor[]
  images: string[]
  tags: string[]
  featured: boolean
  isNew: boolean
  composition?: string
  care?: string[]
}
