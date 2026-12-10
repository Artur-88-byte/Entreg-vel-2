import { useState } from 'react'

const variants = {
  success: { title: 'Tudo certo!', styles: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200', icon: '✓' },
  error: { title: 'Algo deu errado', styles: 'border-rose-400/30 bg-rose-400/10 text-rose-200', icon: '!' },
  warning: { title: 'Atenção', styles: 'border-amber-400/30 bg-amber-400/10 text-amber-100', icon: '!' },
}

export default function Alert({ variant = 'success', title, children, onClose, className = '' }) {
  const config = variants[variant] ?? variants.success
  return (
    <div role="alert" className={`flex items-start gap-3 rounded-xl border p-4 ${config.styles} ${className}`}>
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-black/15 text-sm font-bold">{config.icon}</span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">{title || config.title}</p>
        {children && <div className="mt-1 text-sm opacity-80">{children}</div>}
      </div>
      {onClose && <button onClick={onClose} aria-label="Fechar alerta" className="text-lg leading-none opacity-70 hover:opacity-100">×</button>}
    </div>
  )
}