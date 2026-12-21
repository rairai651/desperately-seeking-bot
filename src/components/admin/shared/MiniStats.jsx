import { motion } from 'framer-motion'
import AnimatedNumber from '../../ui/AnimatedNumber'
import { fadeUp } from '../../../lib/motion'
import { cn } from '../../../lib/cn'

const toneClass = { amber: 'text-amber', red: 'text-red', green: 'text-green', neutral: 'text-ink' }

/** Compact stat row used at the top of sub-pages. Items: { label, value, suffix?, tone?, hint? } */
export default function MiniStats({ items }) {
  return (
    <motion.dl
      variants={fadeUp}
      className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line shadow-card lg:grid-cols-4"
    >
      {items.map((item) => (
        <div key={item.label} className="bg-surface px-5 py-4">
          <dt className="text-[13px] font-medium text-ink-2">{item.label}</dt>
          <dd className={cn('mt-1.5 text-2xl font-semibold tracking-tight tabular-nums', toneClass[item.tone ?? 'neutral'])}>
            {typeof item.value === 'number' ? <AnimatedNumber value={item.value} decimals={item.decimals} /> : item.value}
            {item.suffix && <span className="ml-0.5 text-base text-ink-3">{item.suffix}</span>}
          </dd>
          {item.hint && <p className="mt-1 text-xs text-ink-3">{item.hint}</p>}
        </div>
      ))}
    </motion.dl>
  )
}
