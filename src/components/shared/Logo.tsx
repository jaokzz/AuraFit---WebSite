import Link from "next/link"
import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string
  size?: "sm" | "md" | "lg"
  inverted?: boolean
}

export function Logo({ className, size = "md", inverted = false }: LogoProps) {
  const sizes = {
    sm: "text-lg tracking-[0.25em]",
    md: "text-xl tracking-[0.3em]",
    lg: "text-3xl tracking-[0.35em]",
  }

  return (
    <Link
      href="/"
      aria-label="Aura Fit — página inicial"
      className={cn("group flex items-center gap-2 font-display font-semibold uppercase", className)}
    >
      <span
        className={cn(
          sizes[size],
          "transition-opacity duration-300 group-hover:opacity-70",
          inverted ? "text-[#FAFAF7]" : "text-[#1F4035] dark:text-[#E8E2D5]"
        )}
      >
        Aura Fit
      </span>
    </Link>
  )
}
