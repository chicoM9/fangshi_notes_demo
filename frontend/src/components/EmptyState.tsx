import type { ReactNode } from 'react'

export default function EmptyState({
  icon,
  title,
  description,
  action,
  titleClassName,
  iconClassName,
}: {
  icon: ReactNode
  title: string
  description?: string
  action?: ReactNode
  titleClassName?: string
  iconClassName?: string
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className={`mb-4 ${iconClassName ?? 'text-mint-300'}`}>{icon}</div>
      <h3 className={`text-lg font-medium mb-1 ${titleClassName ?? 'text-text-primary'}`}>{title}</h3>
      {description && <p className="text-sm text-text-secondary mb-4">{description}</p>}
      {action}
    </div>
  )
}
