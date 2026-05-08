interface TagPillProps {
  name: string
  active?: boolean
  removable?: boolean
  onClick?: () => void
  onRemove?: () => void
}

export default function TagPill({ name, active, removable, onClick, onRemove }: TagPillProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium cursor-pointer transition-all duration-200 ${
        active
          ? 'bg-mint-400 text-white border border-mint-400'
          : 'bg-mint-50 text-mint-700 border border-mint-200 hover:bg-mint-100'
      }`}
      onClick={onClick}
    >
      {name}
      {removable && onRemove && (
        <button
          className="ml-0.5 hover:text-red-500 transition-colors"
          onClick={(e) => {
            e.stopPropagation()
            onRemove()
          }}
        >
          ×
        </button>
      )}
    </span>
  )
}
