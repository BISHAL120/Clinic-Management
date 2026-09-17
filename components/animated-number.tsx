"use client"

import { useEffect, useState, useRef } from "react"
import { motion } from "framer-motion"

interface AnimatedNumberProps {
  value: string | number
  variant?: "random" | "countUp" | "roll"
  duration?: number
  delay?: number
  className?: string
}

function DigitReel({
  digit,
  delay,
  duration,
}: {
  digit: string
  delay: number
  duration: number
}) {
  const target = Number(digit)
  const digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0]

  return (
    <span
      className="inline-flex overflow-hidden align-middle leading-none"
      style={{
        height: "1em",
        width: "0.6em",
      }}
    >
      <motion.span
        className="flex flex-col items-center"
        initial={{ y: "0em" }}
        animate={{ y: `-${target}em` }}
        transition={{
          duration,
          delay,
          ease: [0.25, 0.1, 0.25, 1],
        }}
        style={{ willChange: "transform" }}
      >
        {digits.map((d, index) => (
          <span
            key={index}
            style={{ height: "1em", lineHeight: "1em" }}
            className="flex items-center justify-center"
          >
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  )
}

export function AnimatedNumber({
  value,
  variant = "roll",
  duration = 1.5,
  delay = 0,
  className = "",
}: AnimatedNumberProps) {
  const target = String(value)

  if (variant !== "roll") {
    return (
      <LegacyAnimatedNumber
        value={target}
        variant={variant}
        duration={duration}
        delay={delay}
        className={className}
      />
    )
  }

  return (
    <span className={className} aria-label={target} role="text">
      {target.split("").map((char, i) => {
        if (/\d/.test(char)) {
          return (
            <DigitReel
              key={`${target}-${i}`}
              digit={char}
              delay={delay + i * 0.05}
              duration={duration}
            />
          )
        }
        return <span key={`${target}-${i}`}>{char}</span>
      })}
    </span>
  )
}

// ---------------------------------------------------------------------------
// Legacy variants (random / countUp)
// ---------------------------------------------------------------------------

function LegacyAnimatedNumber({
  value,
  variant,
  duration,
  delay,
  className,
}: {
  value: string
  variant: "random" | "countUp"
  duration: number
  delay: number
  className: string
}) {
  const target = value
  const [display, setDisplay] = useState(target)
  const [animating, setAnimating] = useState(false)
  const rafRef = useRef<number>(undefined)

  useEffect(() => {
    const hasDigits = /\d/.test(target)
    if (!hasDigits) {
      setDisplay(target)
      setAnimating(false)
      return
    }

    setAnimating(true)

    const digitIndices: number[] = []
    target.split("").forEach((c, i) => {
      if (/\d/.test(c)) digitIndices.push(i)
    })

    const settleAt = digitIndices.map(() => 0.55 + Math.random() * 0.35)

    if (variant === "random") {
      setDisplay(
        target
          .split("")
          .map((c) => (/\d/.test(c) ? String(Math.floor(Math.random() * 10)) : c))
          .join("")
      )
    } else {
      setDisplay(
        target
          .split("")
          .map((c) => (/\d/.test(c) ? "0" : c))
          .join("")
      )
    }

    let startTime: number | null = null
    let lastUpdate = 0

    const currentDigits: (string | number)[] | null =
      variant === "countUp"
        ? target.split("").map((c, i) => (digitIndices.includes(i) ? 0 : c))
        : null

    function tick(ts: number) {
      if (startTime === null) startTime = ts
      const elapsed = ts - startTime
      const progress = Math.min(elapsed / (duration * 1000), 1)

      const interval = 40 + progress * 140

      if (ts - lastUpdate >= interval) {
        lastUpdate = ts

        if (progress >= 1) {
          setDisplay(target)
          setAnimating(false)
          return
        }

        if (variant === "random") {
          setDisplay(
            target
              .split("")
              .map((c, i) => {
                if (!/\d/.test(c)) return c
                return progress >= settleAt[digitIndices.indexOf(i)]
                  ? c
                  : String(Math.floor(Math.random() * 10))
              })
              .join("")
          )
        } else {
          const settled = digitIndices.filter((_, idx) => progress >= settleAt[idx])

          target.split("").forEach((c, i) => {
            if (/\d/.test(c)) {
              const idx = digitIndices.indexOf(i)
              if (!settled.includes(i)) {
                currentDigits![i] = ((currentDigits![i] as number) + 1) % 10
              } else {
                currentDigits![i] = Number(c)
              }
            }
          })

          setDisplay(
            currentDigits!
              .map((d, i) => (typeof d === "number" ? String(d) : d))
              .join("")
          )
        }
      }

      rafRef.current = requestAnimationFrame(tick)
    }

    const delayTimer = setTimeout(() => {
      startTime = null
      lastUpdate = 0
      rafRef.current = requestAnimationFrame(tick)
    }, delay * 1000)

    return () => {
      clearTimeout(delayTimer)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [value, duration, delay, target, variant])

  return (
    <motion.span
      className={className}
      initial={animating ? { filter: "blur(2px)", opacity: 0.6 } : undefined}
      animate={{ filter: "blur(0px)", opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      aria-label={target}
      role="text"
    >
      {display}
    </motion.span>
  )
}
