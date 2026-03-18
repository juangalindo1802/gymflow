import clsx from 'clsx'

function Textarea({ className, ...props }) {
  return (
    <textarea
      className={clsx(
        'min-h-[120px] w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:ring-4 focus:ring-brand-100',
        className,
      )}
      {...props}
    />
  )
}

export default Textarea
