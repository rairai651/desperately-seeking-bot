/** Quiet monogram + wordmark. The serif is the one brand flourish we keep. */
export default function BrandMark() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex size-8 items-center justify-center rounded-lg bg-brand font-display text-lg leading-none text-on-brand italic">
        d
      </span>
      <div className="leading-tight">
        <p className="font-display text-[17px] tracking-tight text-ink">Desperately Seeking Bot</p>
        <p className="text-[11px] font-medium text-ink-3">Admin console</p>
      </div>
    </div>
  )
}
