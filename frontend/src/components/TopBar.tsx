import { useNavigate } from 'react-router-dom'
import { Search, Plus, FolderPlus, ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import { store } from '../data/store'

interface TopBarProps {
  title?: string
  showBack?: boolean
  showSearch?: boolean
  showNewNote?: boolean
  showNewFolder?: boolean
  searchQuery?: string
  onSearchChange?: (q: string) => void
  onNewFolder?: (name: string) => void
}

export default function TopBar({
  title,
  showBack,
  showSearch = true,
  showNewNote = true,
  showNewFolder = true,
  searchQuery = '',
  onSearchChange,
  onNewFolder,
}: TopBarProps) {
  const navigate = useNavigate()
  const [folderInput, setFolderInput] = useState('')
  const [showFolderInput, setShowFolderInput] = useState(false)

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const handleNewFolder = () => {
    if (folderInput.trim()) {
      if (onNewFolder) {
        onNewFolder(folderInput.trim())
      } else {
        store.addFolder(folderInput.trim())
      }
      setFolderInput('')
      setShowFolderInput(false)
    }
  }

  return (
    <div className="h-14 bg-white border-b border-border flex items-center px-4 gap-3 flex-shrink-0">
      {showBack && (
        <button className="btn-ghost !p-2" onClick={() => navigate(-1)}>
          <ArrowLeft size={18} />
        </button>
      )}

      {title && (
        <h1 className="text-lg font-semibold text-heading truncate">{title}</h1>
      )}

      <div className="flex-1" />

      {showSearch && (
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary/60" />
            <input
              className="input-field !pl-9 !py-2 text-sm w-56"
              placeholder="搜索笔记..."
              value={searchQuery}
              onChange={(e) => onSearchChange?.(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
        </div>
      )}

      {showNewFolder && (
        <div className="relative">
          {showFolderInput ? (
            <div className="flex items-center gap-1">
              <input
                autoFocus
                className="input-field text-sm w-36 !py-1.5"
                placeholder="文件夹名..."
                value={folderInput}
                onChange={(e) => setFolderInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleNewFolder()
                  if (e.key === 'Escape') setShowFolderInput(false)
                }}
                onBlur={() => {
                  if (!folderInput.trim()) setShowFolderInput(false)
                }}
              />
              <button className="btn-primary !py-1.5 !px-3 text-sm" onClick={handleNewFolder}>
                确定
              </button>
            </div>
          ) : (
            <button
              className="btn-secondary !py-1.5 text-sm flex items-center gap-1.5"
              onClick={() => setShowFolderInput(true)}
            >
              <FolderPlus size={16} />
              新建文件夹
            </button>
          )}
        </div>
      )}

      {showNewNote && (
        <button
          className="btn-primary !py-1.5 text-sm flex items-center gap-1.5"
          onClick={() => navigate('/note/new')}
        >
          <Plus size={16} />
          新建笔记
        </button>
      )}
    </div>
  )
}
