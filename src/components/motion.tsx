'use client'

import { motion } from 'framer-motion'
import type { HTMLMotionProps } from 'framer-motion'

export function Reveal({ children, className = '', ...props }: HTMLMotionProps<'div'>) {
  return (
    <motion.div
      {...props}
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function FloatCard({ children, className = '' }: HTMLMotionProps<'div'>) {
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.25, ease: 'easeOut' }} className={className}>
      {children}
    </motion.div>
  )
}
