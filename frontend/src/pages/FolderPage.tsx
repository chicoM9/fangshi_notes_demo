import { useState } from 'react'
import { useParams } from 'react-router-dom'
import TopBar from '../components/TopBar'
import NoteList from '../components/NoteList'
import { store } from '../data/store'

export default function FolderPage() {
  const { id } = useParams<{ id: string }>()
  const folders = store.getFolders()
  const folder = folders.find((f) => f.id === id)
  const [sortBy, setSortBy] = useState<'updatedAt' | 'title'>('updatedAt')
  const [searchQuery, setSearchQuery] = useState('')
  const [tagFilter, setTagFilter] = useState<string | null>(null)

  if (!folder) {
    return (
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar title="文件夹不存在" showBack />
        <div className="flex-1 flex items-center justify-center text-text-secondary">
          该文件夹不存在或已被删除
        </div>
      </div>
    )
  }

  let notes = store.getNotesByFolder(folder.id)
  if (searchQuery) {
    notes = notes.filter((n) =>
      n.title.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }
  if (tagFilter) {
    notes = notes.filter((n) => n.tags.includes(tagFilter))
  }

  notes.sort((a, b) => {
    if (sortBy === 'title') return a.title.localeCompare(b.title)
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  })

  const allTags = [...new Set(store.getNotesByFolder(folder.id).flatMap((n) => n.tags))]

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <TopBar
        title={folder.name}
        showBack
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <div className="border-b border-border bg-white px-6 py-2 flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xs text-text-secondary">排序：</span>
          <button
            className={`text-xs px-3 py-1 rounded-full transition-colors ${
              sortBy === 'updatedAt' ? 'bg-mint-100 text-mint-700 font-medium' : 'text-text-secondary hover:text-mint-700'
            }`}
            onClick={() => setSortBy('updatedAt')}
          >
            更新时间
          </button>
          <button
            className={`text-xs px-3 py-1 rounded-full transition-colors ${
              sortBy === 'title' ? 'bg-mint-100 text-mint-700 font-medium' : 'text-text-secondary hover:text-mint-700'
            }`}
            onClick={() => setSortBy('title')}
          >
            标题
          </button>
        </div>

        {allTags.length > 0 && (
          <>
            <div className="w-px h-4 bg-border" />
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs text-text-secondary">标签：</span>
              <button
                className={`text-xs px-2 py-0.5 rounded-full transition-colors ${
                  tagFilter === null ? 'bg-mint-400 text-white' : 'text-text-secondary hover:text-mint-700'
                }`}
                onClick={() => setTagFilter(null)}
              >
                全部
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  className={`text-xs px-2 py-0.5 rounded-full transition-colors ${
                    tagFilter === tag ? 'bg-mint-400 text-white' : 'text-text-secondary hover:text-mint-700'
                  }`}
                  onClick={() => setTagFilter(tagFilter === tag ? null : tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
        <NoteList notes={notes} emptyMessage="该文件夹暂无笔记" />
      </div>
    </div>
  )
}
