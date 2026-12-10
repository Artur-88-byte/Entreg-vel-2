const variants = {
  primary: 'bg-studio-lime text-zinc-950 hover:bg-lime-300 shadow-glow',
  secondary: 'bg-zinc-800 text-zinc-100 hover:bg-zinc-700 border border-zinc-700',
  danger: 'bg-rose-500 text-white hover:bg-rose-400',
  outline: 'border border-zinc-600 text-zinc-200 hover:border-studio-lime hover:text-studio-lime',
  ghost: 'text-zinc-300 hover:bg-zinc-800 hover:text-white',
}

const sizes = {
  sm: 'px-3 py-2 text-xs',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-5 py-3 text-sm',
}

export default function Button({ children, variant = 'primary', size = 'md', disabled = false, type = 'button', onClick, className = '' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-studio-lime/60 focus:ring-offset-2 focus:ring-offset-studio-bg disabled:cursor-not-allowed disabled:opacity-40 ${variants[variant] ?? variants.primary} ${sizes[size] ?? sizes.md} ${className}`}
    >
      {children}
    </button>
  )
}