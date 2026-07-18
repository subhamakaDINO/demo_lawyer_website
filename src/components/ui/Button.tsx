import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type ButtonProps = {
  variant?: 'gold' | 'outline' | 'ghost'
  children: ReactNode
  href?: string
  className?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  onClick?: () => void
}

export function Button({
  variant = 'gold',
  children,
  href,
  className = '',
  onClick,
  type = 'button',
  disabled,
}: ButtonProps) {
  const base =
    variant === 'gold'
      ? 'btn-gold'
      : variant === 'outline'
        ? 'btn-outline'
        : 'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 font-medium text-navy dark:text-cream hover:bg-navy/5 dark:hover:bg-white/5 transition-colors'

  const content = (
    <>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {variant === 'gold' && (
        <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
          <span className="absolute inset-0 bg-white/0 group-active:bg-white/25 transition-colors" />
        </span>
      )}
    </>
  )

  if (href) {
    return (
      <motion.a
        href={href}
        className={`group ${base} ${className}`}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      className={`group ${base} ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
    >
      {content}
    </motion.button>
  )
}
