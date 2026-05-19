import type { Metadata } from "next"
import { PageIntro } from "@/components/shared/PageIntro"
import { Navbar } from "@/components/shared/Navbar"
import { Hero } from "@/components/sections/Hero"
import { BrandPartners } from "@/components/sections/BrandPartners"
import { Collections } from "@/components/sections/Collections"
import { ProductGrid } from "@/components/sections/ProductGrid"
import { AboutFounders } from "@/components/sections/AboutFounders"
import { Footer } from "@/components/sections/Footer"
import { ManifestoSection } from "@/components/sections/ManifestoSection"
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "@/lib/constants"

export const metadata: Metadata = {
  title: `${SITE_NAME} — Energia que veste`,
  description: SITE_DESCRIPTION,
  alternates: { canonical: SITE_URL },
}

export default function HomePage() {
  return (
    <>
      <PageIntro />
      <Navbar />
      <main id="main-content">
        <Hero />
        <BrandPartners />
        <ManifestoSection />
        <Collections />
        <ProductGrid />
        <AboutFounders />
      </main>
      <Footer />
    </>
  )
}
