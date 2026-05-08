import { useState } from 'react'
import { Search, Plus } from 'lucide-react'
import type { Note } from '../types'
import TagPill from './TagPill'
import { store } from '../data/store'

export default function SearchPanel() {
  const params = new URLSearchParams(window.location.search)
  const initialQuery = params.get('q') || ''
  const [query, setQuery] = useState(initialQuery)
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const [results, setResults] = useState<Note[]>(() =>
    initialQuery ? store.searchNotes(initialQuery) : []
  )
  const [newTagInput, setNewTagInput] = useState('')
  const [showNewTag, setShowNewTag] = useState(false)
  const tags = store.getTags()

  const handleSearch = () => {
    setResults(store.searchNotes(query, activeTag ?? undefined))
  }

  const handleTagClick = (tag: string) => {
    const next = activeTag === tag ? null : tag
    setActiveTag(next)
    setResults(store.searchNotes(query, next ?? undefined))
  }

  const handleAddTag = () => {
    if (newTagInput.trim()) {
      store.addTag(newTagInput.trim())
      setNewTagInput('')
      setShowNewTag(false)
    }
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="p-4 border-b border-border bg-white">
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary/60" />
            <input
              className="input-field !pl-9"
              placeholder="搜索笔记、标签、知识点..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
          <button className="btn-primary" onClick={handleSearch}>
            搜索
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-52 bg-white border-r border-border p-4 overflow-y-auto scrollbar-thin">
          <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-3">
            标签筛选
          </p>
          <div className="space-y-1.5">
            {tags.map((tag) => (
              <button
                key={tag.id}
                className={`w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors ${
                  activeTag === tag.name
                    ? 'bg-mint-400 text-white font-medium'
                    : 'text-text-secondary hover:bg-mint-50 hover:text-mint-700'
                }`}
                onClick={() => handleTagClick(tag.name)}
              >
                {tag.name}
                <span className="ml-1 opacity-60">({tag.count})</span>
              </button>
            ))}

            {showNewTag ? (
              <div className="flex items-center gap-1 pt-2">
                <input
                  autoFocus
                  className="input-field !py-1 text-xs flex-1"
                  placeholder="新标签名"
                  value={newTagInput}
                  onChange={(e) => setNewTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleAddTag()
                    if (e.key === 'Escape') setShowNewTag(false)
                  }}
                />
                <button className="btn-primary !py-1 !px-2" onClick={handleAddTag}>
                  <Plus size={12} />
                </button>
              </div>
            ) : (
              <button
                className="flex items-center gap-1 text-xs text-mint-600 hover:text-mint-700 px-3 py-1.5"
                onClick={() => setShowNewTag(true)}
              >
                <Plus size={12} />
                新增 Tag
              </button>
            )}
          </div>
        </div>

        <div className="flex-1 p-6 overflow-y-auto scrollbar-thin">
          {results.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-text-secondary">
              <Search size={40} className="mb-3 opacity-30" />
              <p>输入关键词开始搜索</p>
            </div>
          ) : (
            <div className="space-y-3">
              {results.map((note) => (
                <div
                  key={note.id}
                  className="card p-4 cursor-pointer hover:shadow-md hover:border-mint-200 transition-all"
                  onClick={() => window.open(`/note/${note.id}`, '_self')}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium text-sm text-card-title">{note.title}</h4>
                      <p className="text-xs text-text-secondary mt-1 line-clamp-2">
                        {note.summary}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {note.tags.map((tag) => (
                          <TagPill key={tag} name={tag} active={activeTag === tag} />
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2 flex-shrink-0 ml-4">
                      <span className="text-xs text-text-secondary/60">
                        {new Date(note.updatedAt).toLocaleDateString('zh-CN')}
                      </span>
                      <button
                        className="text-xs text-mint-600 hover:text-mint-700 font-medium"
                        onClick={(e) => {
                          e.stopPropagation()
                          window.open(`/note/${note.id}`, '_self')
                        }}
                      >
                        预览
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
