import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/shared/Navbar"
import { Footer } from "@/components/sections/Footer"
import { ProductDetail } from "./ProductDetail"
import { getProductBySlug, products } from "@/lib/products"
import { SITE_NAME, SITE_URL } from "@/lib/constants"

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) return {}

  const productUrl = `${SITE_URL}/produtos/${product.slug}`

  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: productUrl },
    openGraph: {
      title: `${product.name} | ${SITE_NAME}`,
      description: product.shortDescription,
      images: [{ url: product.images[0], width: 800, height: 1000, alt: product.name }],
      url: productUrl,
    },
  }
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) notFound()

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen pt-16">
        <ProductDetail product={product} />
      </main>
      <Footer />
    </>
  )
}
