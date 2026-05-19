import { Geist, Cormorant_Garamond, Dancing_Script } from "next/font/google"

export const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
})

export const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"], // "700" unused in design
  style: ["normal", "italic"],
  display: "swap",
})

// preload: false — used only as a decorative script accent, not critical text
export const dancingScript = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
  preload: false,
})
