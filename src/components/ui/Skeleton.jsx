import { cn } from '../../lib/cn'

export default function Skeleton({ className, style }) {
  return <div className={cn('dsb-shimmer rounded-md', className)} style={style} aria-hidden />
}
