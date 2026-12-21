import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import { formatNumber } from '../../lib/format'

/**
 * Counts up to `value` once it scrolls into view.
 * Renders a MotionValue, so the number animates without React re-renders
 * and without touching the DOM directly.
 */
export default function AnimatedNumber({ value, decimals = 0, duration = 1.1, className }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const count = useMotionValue(0)
  const text = useTransform(count, (latest) => formatNumber(latest, { decimals }))

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      count.set(value)
      return
    }
    const controls = animate(count, value, { duration, ease: [0.22, 1, 0.36, 1] })
    return () => controls.stop()
  }, [inView, value, duration, reduce, count])

  return (
    <motion.span ref={ref} className={className}>
      {text}
    </motion.span>
  )
}
