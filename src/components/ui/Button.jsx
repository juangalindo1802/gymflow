import clsx from 'clsx'

const variants = {
  primary:
    'bg-slate-950 text-white shadow-[0_18px_45px_-22px_rgba(15,23,42,0.7)] hover:-translate-y-0.5 hover:bg-slate-800 focus-visible:ring-slate-950',
  secondary:
    'border border-slate-200/90 bg-white/95 text-slate-900 shadow-sm hover:-translate-y-0.5 hover:border-brand-200 hover:text-brand-700 focus-visible:ring-brand-500',
  accent:
    'bg-[linear-gradient(135deg,#0d95ef_0%,#14b8a6_100%)] text-white shadow-[0_18px_38px_-20px_rgba(13,149,239,0.8)] hover:-translate-y-0.5 hover:brightness-105 focus-visible:ring-brand-500',
  subtle:
    'bg-slate-100/90 text-slate-700 hover:-translate-y-0.5 hover:bg-slate-200 focus-visible:ring-slate-300',
}

function Button({
  children,
  className,
  icon: Icon,
  variant = 'primary',
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={clsx(
        'inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70',
        variants[variant],
        className,
      )}
      {...props}
    >
      {Icon ? <Icon size={18} /> : null}
      {children}
    </button>
  )
}

export default Button
