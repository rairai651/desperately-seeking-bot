import { motion } from 'framer-motion'
import { LoaderCircle } from 'lucide-react'
import { cn } from '../../lib/cn'

const variants = {
  primary: 'bg-brand text-on-brand hover:bg-brand-hover shadow-card',
  secondary: 'bg-surface text-ink border border-line hover:border-line-strong hover:bg-surface-2 shadow-card',
  ghost: 'text-ink-2 hover:text-ink hover:bg-surface-2',
  subtle: 'bg-surface-2 text-ink hover:bg-surface-3',
}

const sizes = {
  sm: 'h-8 px-3 text-[13px] gap-1.5 rounded-lg',
  md: 'h-9 px-3.5 text-sm gap-2 rounded-lg',
  lg: 'h-10 px-4 text-sm gap-2 rounded-xl',
  icon: 'h-9 w-9 rounded-lg',
}

export default function Button({
  variant = 'secondary',
  size = 'md',
  loading = false,
  disabled,
  icon: Icon,
  iconRight: IconRight,
  className,
  children,
  ...props
}) {
  const isDisabled = disabled || loading
  return (
    <motion.button
      type="button"
      whileTap={isDisabled ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.12 }}
      disabled={isDisabled}
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center font-semibold whitespace-nowrap select-none',
        'transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
        'disabled:cursor-not-allowed disabled:opacity-50',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {loading ? (
        <LoaderCircle className="size-4 animate-spin" aria-hidden />
      ) : (
        Icon && <Icon className="size-4" strokeWidth={2} aria-hidden />
      )}
      {children}
      {IconRight && !loading && <IconRight className="size-4" strokeWidth={2} aria-hidden />}
    </motion.button>
  )
}
