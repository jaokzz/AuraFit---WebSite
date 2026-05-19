"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { ArrowRight, Zap, Shield, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const EASE = [0.16, 1, 0.3, 1] as const

function fadeUpTransition(delay: number) {
  return {
    hidden: { opacity: 0, y: 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: EASE, delay },
    },
  }
}

const stats = [
  { icon: Zap, value: "2M+", label: "Workouts logged" },
  { icon: Shield, value: "98%", label: "Retention rate" },
  { icon: TrendingUp, value: "3.2×", label: "Faster results" },
]

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background px-4"
    >
      {/* Background gradient */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[900px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 h-[400px] w-[600px] rounded-full bg-primary/5 blur-[80px]" />
      </div>

      <div className="w-full max-w-5xl mx-auto text-center">
        {/* Eyebrow */}
        <motion.div
          variants={fadeUpTransition(0)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <Badge
            variant="secondary"
            className="mb-8 gap-1.5 border border-primary/20 bg-primary/5 text-primary px-4 py-1.5 text-sm font-medium"
          >
            <Zap className="h-3.5 w-3.5" />
            Now in public beta
          </Badge>
        </motion.div>

        {/* Heading */}
        <motion.h1
          variants={fadeUpTransition(0.1)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground leading-[1.05]"
        >
          Train with{" "}
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-primary via-sky-400 to-primary bg-clip-text text-transparent">
              precision.
            </span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
              className="absolute -bottom-1 left-0 right-0 h-[3px] origin-left rounded-full bg-gradient-to-r from-primary via-sky-400 to-primary"
            />
          </span>
          <br />
          Recover with science.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeUpTransition(0.2)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-8 mx-auto max-w-2xl text-lg sm:text-xl text-muted-foreground leading-relaxed"
        >
          AuraFit combines AI-powered workout planning, recovery analytics, and
          real-time biometric tracking — so every rep counts.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={fadeUpTransition(0.3)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
            <Button
              size="lg"
              className="h-14 px-8 text-base font-semibold rounded-full bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25 transition-all duration-150"
            >
              Start for free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-8 text-base font-semibold rounded-full border-border/60 hover:bg-muted/50 transition-all duration-150"
            >
              See how it works
            </Button>
          </motion.div>
        </motion.div>

        {/* Social proof */}
        <motion.p
          variants={fadeUpTransition(0.35)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-5 text-sm text-muted-foreground"
        >
          No credit card required · Cancel anytime
        </motion.p>

        {/* Stats */}
        <motion.div
          variants={fadeUpTransition(0.45)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-20 grid grid-cols-3 gap-8 max-w-2xl mx-auto"
        >
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <p className="text-3xl font-bold text-foreground tracking-tight">{value}</p>
              <p className="text-sm text-muted-foreground">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
