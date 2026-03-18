import clsx from 'clsx'

function Card({ children, className }) {
  return <div className={clsx('panel-surface', className)}>{children}</div>
}

export default Card
