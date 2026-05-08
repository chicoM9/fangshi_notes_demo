import { useState } from 'react'
import TopBar from '../components/TopBar'
import FolderCard from '../components/FolderCard'
import { store } from '../data/store'

function getGroup(folder: { updatedAt: string }) {
  const now = new Date()
  const date = new Date(folder.updatedAt)
  const days = (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24)
  if (days < 1) return '今天'
  if (days < 7) return '过去一周'
  return '过去一月'
}

export default function HomePage() {
  const [folders] = useState(() => store.getFolders())
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = searchQuery
    ? folders.filter((f) => f.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : folders

  const groups: Record<string, typeof folders> = {}
  filtered.forEach((f) => {
    const g = getGroup(f)
    if (!groups[g]) groups[g] = []
    groups[g].push(f)
  })

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <TopBar
        title="文件夹"
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
        {Object.entries(groups).map(([group, items]) => (
          <div key={group} className="mb-8">
            <h2 className="text-sm font-semibold text-text-secondary/70 uppercase tracking-wider mb-3 px-1">
              {group}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {items.map((f) => (
                <FolderCard key={f.id} folder={f} />
              ))}
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-text-secondary">
            <span className="text-4xl mb-3">📁</span>
            <p>{searchQuery ? '没有找到匹配的文件夹' : '还没有文件夹'}</p>
            <p className="text-sm">点击「新建文件夹」开始</p>
          </div>
        )}
      </div>
    </div>
  )
}
