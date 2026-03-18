import clsx from 'clsx'

function Logo({ light = false, compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={clsx(
          'flex h-11 w-11 items-center justify-center rounded-2xl text-lg font-black shadow-lg',
          light
            ? 'bg-white text-slate-950 shadow-white/10'
            : 'bg-slate-950 text-white shadow-slate-950/10',
        )}
      >
        GF
      </div>
      {compact ? null : (
        <div>
          <p
            className={clsx(
              'font-display text-lg font-semibold tracking-tight',
              light ? 'text-white' : 'text-slate-950',
            )}
          >
            GymFlow
          </p>
          <p
            className={clsx(
              'text-xs',
              light ? 'text-slate-300' : 'text-slate-500',
            )}
          >
            Operating system for gyms
          </p>
        </div>
      )}
    </div>
  )
}

export default Logo
