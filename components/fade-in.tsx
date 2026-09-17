"use client"

import { Children, ReactNode } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { usePathname } from "next/navigation"

const easeOut = [0.23, 0.86, 0.39, 1] as const

// ---------------------------------------------------------------------------
// Fade + slide-up — for any section
// ---------------------------------------------------------------------------
export function FadeIn({
  children,
  className,
  delay = 0,
  y = 8,
  duration = 0.45,
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  duration?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, delay, ease: easeOut }}
    >
      {children}
    </motion.div>
  )
}

// ---------------------------------------------------------------------------
// Stagger grid — items animate top‑right → bottom‑left
// Children are ordered by reversed col (rightmost first) then row.
// ---------------------------------------------------------------------------
export function StaggerGrid({
  children,
  className,
  cols = 6,
  staggerDelay = 0.04,
}: {
  children: ReactNode
  className?: string
  cols?: number
  staggerDelay?: number
}) {
  const items = Children.toArray(children)

  return (
    <div className={className}>
      {items.map((child, i) => {
        const col = i % cols
        const row = Math.floor(i / cols)
        const idx = row * cols + (cols - 1 - col)

        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: idx * staggerDelay,
              ease: easeOut,
            }}
          >
            {child}
          </motion.div>
        )
      })}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Section sequence — each section waits for the previous
// Usage: <Section index={0}>…</Section> <Section index={1}>…</Section>
// ---------------------------------------------------------------------------
export function Section({
  children,
  className,
  index = 0,
  y = 6,
}: {
  children: ReactNode
  className?: string
  index?: number
  y?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.08 + index * 0.15, ease: easeOut }}
    >
      {children}
    </motion.div>
  )
}

// ---------------------------------------------------------------------------
// Page transition — wrap layout children to animate on route change
// ---------------------------------------------------------------------------
export function PageTransition({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const pathname = usePathname()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        className={className}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.35, ease: easeOut }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
