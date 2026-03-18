function EmptyState({ title, description, action }) {
  return (
    <div className="panel-surface flex flex-col items-center justify-center rounded-[32px] px-8 py-14 text-center">
      <h3 className="font-display text-2xl font-semibold text-slate-950">{title}</h3>
      <p className="mt-3 max-w-lg text-sm leading-6 text-slate-500">{description}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  )
}

export default EmptyState
