import { FolderOpen } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import type { Folder } from '../types'

export default function FolderCard({ folder }: { folder: Folder }) {
  const navigate = useNavigate()

  const getTimeLabel = (dateStr: string) => {
    const date = new Date(dateStr)
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const hours = diff / (1000 * 60 * 60)
    if (hours < 24) return '今天'
    if (hours < 48) return '昨天'
    return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })
  }

  return (
    <div
      className="card p-4 cursor-pointer hover:shadow-md hover:border-mint-200 transition-all duration-200 group"
      onClick={() => navigate(`/folder/${folder.id}`)}
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 bg-mint-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-mint-200 transition-colors">
          <FolderOpen size={20} className="text-mint-600" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium text-card-title truncate">{folder.name}</h3>
          <p className="text-xs text-text-secondary mt-0.5">{folder.noteCount} 篇笔记</p>
        </div>
        <span className="text-xs text-text-secondary/60 flex-shrink-0">{getTimeLabel(folder.updatedAt)}</span>
      </div>
    </div>
  )
}
