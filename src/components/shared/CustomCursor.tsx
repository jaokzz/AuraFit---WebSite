"use client"

import { useEffect, useRef } from "react"

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const target = useRef({ x: -100, y: -100 })
  const current = useRef({ x: -100, y: -100 })
  const rafId = useRef<number>(0)

  useEffect(() => {
    if (typeof window === "undefined") return
    if (!window.matchMedia("(pointer: fine)").matches) return

    const cursor = cursorRef.current
    if (!cursor) return

    document.body.classList.add("custom-cursor-active")

    const onMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY }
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

    const tick = () => {
      current.current.x += (target.current.x - current.current.x) * 0.12
      current.current.y += (target.current.y - current.current.y) * 0.12
      cursor.style.transform = `translate(${current.current.x}px, ${current.current.y}px) translate(-50%, -50%)`
      rafId.current = requestAnimationFrame(tick)
    }

    rafId.current = requestAnimationFrame(tick)
    document.addEventListener("mousemove", onMove, { passive: true })
    document.addEventListener("mouseover", onOver)
    document.addEventListener("mouseout", onOut)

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
