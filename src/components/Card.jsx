export default function Card({ children, title, description, footer, className = '' }) {
  return (
    <section className={`rounded-2xl border border-zinc-800 bg-studio-panel p-5 shadow-lg shadow-black/10 ${className}`}>
      {(title || description) && (
        <header className="mb-4">
          {title && <h3 className="text-base font-semibold text-white">{title}</h3>}
          {description && <p className="mt-1 text-sm leading-6 text-zinc-500">{description}</p>}
        </header>
      )}
      <div>{children}</div>
      {footer && <footer className="mt-5 border-t border-zinc-800 pt-4">{footer}</footer>}
    </section>
  )
}