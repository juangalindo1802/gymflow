import clsx from 'clsx'

function Skeleton({ className }) {
  return (
    <div
      className={clsx(
        'animate-pulse rounded-2xl bg-[linear-gradient(90deg,rgba(226,232,240,0.55)_0%,rgba(241,245,249,0.9)_50%,rgba(226,232,240,0.55)_100%)] bg-[length:200%_100%]',
        className,
      )}
    />
  )
}

export default Skeleton
