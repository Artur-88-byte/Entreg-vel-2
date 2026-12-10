const variants = {
  success: 'bg-emerald-400/10 text-emerald-300 ring-emerald-400/20',
  error: 'bg-rose-400/10 text-rose-300 ring-rose-400/20',
  warning: 'bg-amber-400/10 text-amber-200 ring-amber-400/20',
  info: 'bg-sky-400/10 text-sky-300 ring-sky-400/20',
  neutral: 'bg-zinc-700/60 text-zinc-300 ring-zinc-600/50',
}

export default function Badge({ children, variant = 'neutral', dot = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${variants[variant] ?? variants.neutral} ${className}`}>
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  )
}