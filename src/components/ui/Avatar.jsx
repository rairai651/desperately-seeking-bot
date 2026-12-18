import { cn } from '../../lib/cn'
import { initials } from '../../lib/format'

const sizes = {
  xs: 'size-6 text-[10px]',
  sm: 'size-8 text-xs',
  md: 'size-10 text-sm',
}

// Muted, low-saturation tints so avatars never compete with status colours.
const palette = [
  'bg-[#dfe9e4] text-[#2d5a4f]',
  'bg-[#e6e2d8] text-[#5e5236]',
  'bg-[#dde3ec] text-[#3d5170]',
  'bg-[#e9dfdf] text-[#6b4545]',
  'bg-[#e1e6dc] text-[#46583a]',
]

function tintFor(name) {
  let hash = 0
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0
  return palette[hash % palette.length]
}

export default function Avatar({ name = '', size = 'sm', className }) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full font-semibold tracking-tight',
        sizes[size],
        tintFor(name),
        className,
      )}
      aria-hidden
    >
      {initials(name)}
    </span>
  )
}
