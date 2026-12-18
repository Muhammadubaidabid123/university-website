"use client"

import { motion, useReducedMotion } from "motion/react"
import { useRef, useState } from "react"
import { useNavigate, useMatch } from "react-router-dom"

const outgoingVariants = {
  rest: { transform: "translateY(0%)" },
  active: { transform: "translateY(100%)" },
}

const incomingVariants = {
  rest: { transform: "translateY(-100%)" },
  active: { transform: "translateY(0%)" },
}

const transition = {
  duration: 0.3,
  ease: [0.338, 0.015, 0.395, 0.959],
}

export default function RollingNavLink({ text, to, end = false }) {
  const navigate = useNavigate()
  // Check if link is active/current page
  const isActive = Boolean(useMatch(end ? { path: to, end: true } : { path: to }))
  
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState(false)
  const activeRef = useRef(false)
  const animating = useRef(false)
  const pendingRequest = useRef(null)
  const hovered = useRef(false)
  const focused = useRef(false)

  const updateActive = (next) => {
    activeRef.current = next
    setActive(next)
  }

  const requestActive = (next) => {
    if (reduceMotion) return
    if (next === activeRef.current) {
      pendingRequest.current = null
      return
    }
    if (animating.current) {
      pendingRequest.current = next
      return
    }
    animating.current = true
    updateActive(next)
  }

  const completeAnimation = () => {
    if (!animating.current) return
    animating.current = false

    if (
      pendingRequest.current !== null &&
      pendingRequest.current !== activeRef.current
    ) {
      const next = pendingRequest.current
      pendingRequest.current = null
      animating.current = true
      updateActive(next)
    } else {
      pendingRequest.current = null
    }
  }

  return (
    <motion.button
      type="button"
      onClick={() => navigate(to)}
      className={`relative cursor-pointer pb-1 font-semibold transition ${
        isActive
          ? "text-blue-600 border-b-2 border-blue-600"
          : "text-slate-700 hover:text-blue-600"
      }`}
      aria-label={text}
      onHoverStart={() => {
        hovered.current = true
        requestActive(true)
      }}
      onHoverEnd={() => {
        hovered.current = false
        requestActive(focused.current)
      }}
      onFocus={() => {
        focused.current = true
        requestActive(true)
      }}
      onBlur={() => {
        focused.current = false
        requestActive(hovered.current)
      }}
    >
      <span className="relative block overflow-hidden h-[1.25em]">
        <motion.span
          className="block whitespace-nowrap"
          variants={outgoingVariants}
          initial="rest"
          animate={active ? "active" : "rest"}
          onAnimationComplete={completeAnimation}
          transition={transition}
        >
          {text}
        </motion.span>
        <motion.span
          className="absolute inset-0 block whitespace-nowrap text-blue-600"
          variants={incomingVariants}
          initial="rest"
          animate={active ? "active" : "rest"}
          transition={transition}
        >
          {text}
        </motion.span>
      </span>
    </motion.button>
  )
}