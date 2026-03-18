import clsx from 'clsx'

function Input({ className, error, ...props }) {
  return (
    <input
      className={clsx(
        'w-full rounded-2xl border bg-white/95 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:ring-4 focus:ring-brand-100',
        error ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-100' : 'border-slate-200',
        className,
      )}
      {...props}
    />
  )
}

export default Input
