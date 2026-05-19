import type { Metadata } from "next"
import { Navbar } from "@/components/shared/Navbar"
import { Footer } from "@/components/sections/Footer"
import { CatalogClient } from "./CatalogClient"
import { products } from "@/lib/products"

export const metadata: Metadata = {
  title: "Coleção",
  description: "Explore toda a coleção Aura Fit — leggings, tops, conjuntos e mais. Moda fitness premium feminina e masculina.",
}

export default function ProdutosPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen pt-16">
        <CatalogClient products={products} />
      </main>
      <Footer />
    </>
  )
}
