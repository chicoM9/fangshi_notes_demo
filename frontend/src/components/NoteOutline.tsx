import { BookOpen } from 'lucide-react'

interface NoteOutlineProps {
  content: string
}

function slugifyHeading(text: string, index?: number) {
  return text.trim().toLowerCase().replace(/[^\w一-龥]+/g, '-').replace(/^-+|-+$/g, '') + (index !== undefined ? '-' + index : '')
}

export default function NoteOutline({ content }: NoteOutlineProps) {
  const headings = content
    .split('\n')
    .filter((line) => line.match(/^#{1,3} /))
    .map((line, i) => ({
      level: line.match(/^(#{1,3})/)?.[1].length ?? 1,
      text: line.replace(/^#{1,3} /, '').trim(),
      index: i,
    }))

  if (headings.length === 0) {
    return (
      <div className="text-xs text-text-secondary py-4 text-center">
        <BookOpen size={20} className="mx-auto mb-1 opacity-40" />
        暂无目录
      </div>
    )
  }

  return (
    <div className="space-y-0.5">
      <div className="flex items-center gap-2 mb-3">
        <BookOpen size={14} className="text-text-secondary" />
        <span className="text-xs font-medium text-text-secondary">目录</span>
      </div>
      {headings.map((h, i) => (
        <div
          key={i}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs cursor-pointer hover:bg-mint-50 transition-colors text-text-secondary hover:text-mint-700"
          style={{ paddingLeft: 8 + h.level * 12 }}
          onClick={() => {
            const id = slugifyHeading(h.text, h.index)
            const el = document.getElementById(id)
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }
          }}
        >
          <span className="flex-shrink-0 text-text-secondary/40">#</span>
          <span className="truncate">{h.text}</span>
        </div>
      ))}
    </div>
  )
}
