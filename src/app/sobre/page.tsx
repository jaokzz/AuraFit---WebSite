import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Navbar } from "@/components/shared/Navbar"
import { Footer } from "@/components/sections/Footer"
import { AboutContent } from "./AboutContent"

export const metadata: Metadata = {
  title: "Nossa história",
  description: "Conheça a Aura Fit — nascemos em Iporã do Oeste - SC com a missão de unir moda, movimento e performance.",
}

export default function SobrePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen pt-16">
        <AboutContent />
      </main>
      <Footer />
    </>
  )
}
