export default function Input({ label, id, placeholder, value, onChange, type = 'text', error, helperText, disabled = false, className = '' }) {
  const inputId = id || label?.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'ui-input'
  return (
    <div className={`w-full ${className}`}>
      {label && <label htmlFor={inputId} className="mb-2 block text-sm font-medium text-zinc-200">{label}</label>}
      <input
        id={inputId}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={error || helperText ? `${inputId}-help` : undefined}
        className={`w-full rounded-xl border bg-zinc-950/70 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600 transition focus:ring-2 disabled:cursor-not-allowed disabled:opacity-50 ${error ? 'border-rose-500/70 focus:border-rose-400 focus:ring-rose-500/20' : 'border-zinc-700 focus:border-studio-lime focus:ring-studio-lime/15'}`}
      />
      {(error || helperText) && <p id={`${inputId}-help`} className={`mt-2 text-xs ${error ? 'text-rose-300' : 'text-zinc-500'}`}>{error || helperText}</p>}
    </div>
  )
}