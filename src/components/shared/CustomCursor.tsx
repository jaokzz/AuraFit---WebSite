"use client"

import { useEffect, useRef } from "react"

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const target = useRef({ x: -100, y: -100 })
  const current = useRef({ x: -100, y: -100 })
  const rafId = useRef<number>(0)
  const moved = useRef(false) // dirty flag — only loop while position is unsettled

  useEffect(() => {
    if (typeof window === "undefined") return
    if (!window.matchMedia("(pointer: fine)").matches) return

    const cursor = cursorRef.current
    if (!cursor) return

    document.body.classList.add("custom-cursor-active")

    const tick = () => {
      const dx = target.current.x - current.current.x
      const dy = target.current.y - current.current.y
      current.current.x += dx * 0.12
      current.current.y += dy * 0.12
      cursor.style.transform = `translate(${current.current.x}px, ${current.current.y}px) translate(-50%, -50%)`

      // Stop looping once cursor has converged — saves 60fps idle CPU
      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
        rafId.current = requestAnimationFrame(tick)
      } else {
        moved.current = false
      }
    }

    const onMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY }
      if (!moved.current) {
        moved.current = true
        rafId.current = requestAnimationFrame(tick)
      }
    }

    const onOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a, button")) {
        cursor.style.width = "32px"
        cursor.style.height = "32px"
        cursor.style.opacity = "0.3"
      }
    }

    const onOut = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a, button")) {
        cursor.style.width = "16px"
        cursor.style.height = "16px"
        cursor.style.opacity = "0.5"
      }
    }

    document.addEventListener("mousemove", onMove, { passive: true })
    document.addEventListener("mouseover", onOver, { passive: true })
    document.addEventListener("mouseout", onOut, { passive: true })

    return () => {
      document.body.classList.remove("custom-cursor-active")
      document.removeEventListener("mousemove", onMove)
      document.removeEventListener("mouseover", onOver)
      document.removeEventListener("mouseout", onOut)
      cancelAnimationFrame(rafId.current)
    }
  }, [])

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: 16,
        height: 16,
        borderRadius: "50%",
        backgroundColor: "#1F4035",
        opacity: 0.5,
        pointerEvents: "none",
        zIndex: 998,
        transition: "width 0.18s ease, height 0.18s ease, opacity 0.18s ease",
        willChange: "transform",
      }}
    />
  )
}
