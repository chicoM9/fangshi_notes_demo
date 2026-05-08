import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Edit3, Search, Info, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { store } from '../data/store'
import NoteEditor from '../components/NoteEditor'
import NoteOutline from '../components/NoteOutline'
import TagPill from '../components/TagPill'
import TagManager from '../components/TagManager'

function TagSearchModal({
  onClose,
  noteId,
}: {
  onClose: () => void
  noteId: string
}) {
  const navigate = useNavigate()
  const note = store.getNote(noteId)
  if (!note) return null

  const tagColorPool = ['#7FAE8A', '#C8B06A', '#7D9DBB', '#9B8BB8', '#C48F6A', '#6FA7A0']
  const tagColorMap: Record<string, string> = {}
  let colorIdx = 0
  if (note) {
    note.tags.forEach((t) => {
      if (!tagColorMap[t]) {
        tagColorMap[t] = tagColorPool[colorIdx % tagColorPool.length]
        colorIdx++
      }
    })
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/15 backdrop-blur-sm" />
      <div
        className="relative w-[420px] mx-4 animate-in fade-in zoom-in-96 duration-200 rounded-[28px] border bg-[#F8F3E8] border-[#E5D8BE] shadow-[0_22px_60px_rgba(69,58,37,0.16)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 3D hanging bookmark ribbon — protrudes above card */}
        <img
          src="/bookmark_ribbon_wide_natural_gradient.svg"
          alt=""
          className="absolute -top-3.5 left-11 z-30 w-16 h-24 pointer-events-none select-none"
        />

        {/* Close button — absolute, outside title flow */}
        <button
          className="absolute top-4 right-4 z-20 text-[#8A7650]/50 hover:text-[#8A7650] transition-colors"
          onClick={onClose}
        >
          <X size={18} />
        </button>

        {/* Content */}
        <div className="p-8 pt-10">
          {/* Title — centered */}
          <div className="text-center mb-7">
            <h2 className="text-xl text-[#3D3526]">标签检索题库</h2>
            <p className="text-xs text-[#7A715F] mt-1.5">根据当前笔记标签，检索相关题目</p>
          </div>

          {/* Tag area — relaxed inner card */}
          <div className="bg-[#FFFDF8] border border-[#E7D8B7] rounded-2xl p-5 mb-6">
            <p className="text-xs font-medium text-[#7A715F] mb-3">当前笔记标签</p>
            <div className="flex flex-wrap gap-3">
              {note.tags.length > 0 ? (
                note.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm bg-[#FCF8EF] border border-[#E6D7B8] text-[#4A3D26]"
                  >
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ backgroundColor: tagColorMap[tag] || '#7FAE8A' }}
                    />
                    {tag}
                  </span>
                ))
              ) : (
                <span className="text-sm text-[#7A715F]/60">暂无标签</span>
              )}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              className="flex-1 bg-[#FFFDF8] border border-[#D8BF86] text-[#6A5630] font-medium py-2.5 px-4 rounded-xl transition-colors text-sm hover:bg-[#FCF8EF]"
              onClick={onClose}
            >
              管理标签
            </button>
            <button
              className="flex-1 bg-[#D6B873] hover:bg-[#C6A762] text-[#2F2A1F] font-medium py-2.5 px-4 rounded-xl transition-colors text-sm flex items-center justify-center gap-2"
              onClick={() => {
                onClose()
                navigate(`/note/${noteId}/questions`)
              }}
            >
              <Search size={15} />
              进入题库检索
            </button>
          </div>

          {/* Bottom hint */}
          {note.tags.length > 0 && (
            <div className="mt-5 pt-4 border-t border-[#E5D8BE] flex items-start gap-2">
              <Info size={14} className="mt-0.5 text-[#8A7650]/60 flex-shrink-0" />
              <p className="text-sm text-[#8A7650]">将携带标签上下文进入题库，提升检索精准度</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function NotePage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const note = store.getNote(id ?? '')

  const [isEditing, setIsEditing] = useState(false)
  const [showTagSearch, setShowTagSearch] = useState(false)
  const [showRightPanel, setShowRightPanel] = useState<'tags' | 'ai' | 'related' | null>(null)
  const [outlineCollapsed, setOutlineCollapsed] = useState(false)
  const [tags, setTags] = useState(note?.tags ?? [])

  if (!note) {
    return (
      <div className="flex-1 flex items-center justify-center text-text-secondary">
        笔记不存在
      </div>
    )
  }

  const handleSave = (data: { title: string; content: string; tags: string[] }) => {
    store.updateNote(note.id, { ...data })
    setTags(data.tags)
    setIsEditing(false)
  }

  const handleUpdateTags = () => {
    const extracted = note.content.match(/#(\S+)/g)?.map((t) => t.replace('#', '')) ?? []
    const newTags = [...new Set([...note.tags, ...extracted])]
    setTags(newTags)
    store.updateNote(note.id, { tags: newTags })
  }

  const relatedNotes = store
    .getNotes()
    .filter((n) => n.id !== note.id && n.tags.some((t) => note.tags.includes(t)))
    .slice(0, 5)

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Top bar - simplified: back, title, edit, tag-search, update-tags */}
      <div className="h-14 bg-white border-b border-border flex items-center px-4 gap-3 flex-shrink-0">
        <button className="btn-ghost !p-2" onClick={() => navigate(-1)}>
          <ArrowLeft size={18} />
        </button>
        <h1 className="text-base font-semibold text-heading truncate flex-1">
          {isEditing ? '编辑模式' : note.title}
        </h1>

        {!isEditing && (
          <div className="flex items-center gap-1">
            {tags.slice(0, 3).map((tag) => (
              <TagPill key={tag} name={tag} />
            ))}
            {tags.length > 3 && (
              <span className="text-xs text-text-secondary">+{tags.length - 3}</span>
            )}
          </div>
        )}

        <div className="w-px h-5 bg-border mx-1" />

        {/* Edit button */}
        <button
          className={`btn-ghost !p-2 ${isEditing ? 'bg-mint-100 text-mint-700' : ''}`}
          onClick={() => setIsEditing(!isEditing)}
          title="编辑笔记"
        >
          <Edit3 size={16} />
        </button>

        {/* Tag search button (with bookmark visual) */}
        <button
          className={`!p-2 rounded-xl transition-colors ${
            showTagSearch
              ? 'bg-[#FFF8EA] border border-[#D9BE7E] text-[#6A5630] hover:bg-[#F8EED6] shadow-sm'
              : 'btn-ghost !p-2'
          }`}
          onClick={() => setShowTagSearch(true)}
          title="标签检索 + 搜题"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
          </svg>
        </button>

        {/* Update tags text button */}
        {!isEditing && (
          <button
            className="text-sm font-semibold text-mint-700 hover:text-mint-800 hover:bg-mint-50 px-2 py-1 rounded-lg transition-colors"
            onClick={handleUpdateTags}
          >
            更新标签
          </button>
        )}
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left outline with collapse/expand animation */}
        {!isEditing && (
          <div
            className={`bg-white border-r border-border overflow-hidden flex-shrink-0 transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[width] ${
              outlineCollapsed ? '' : 'overflow-y-auto scrollbar-thin'
            }`}
            style={{ width: outlineCollapsed ? '64px' : '192px' }}
          >
            {outlineCollapsed ? (
              /* Collapsed: thin bar with expand button */
              <div className="flex flex-col items-center pt-5 px-2" style={{ width: '64px' }}>
                <button
                  className="h-8 w-8 flex items-center justify-center rounded-lg text-text-secondary hover:bg-mint-50 hover:text-mint-700 transition-colors mx-auto"
                  onClick={() => setOutlineCollapsed(false)}
                  title="展开目录"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            ) : (
              /* Expanded: outline panel with collapse button */
              <div className="flex flex-col" style={{ width: '192px' }}>
                <div className="flex items-center justify-end px-4 pt-4 pb-0">
                  <button
                    className="h-7 w-7 flex items-center justify-center rounded-lg text-text-secondary/40 hover:bg-mint-50 hover:text-mint-700 transition-colors mr-1"
                    onClick={() => setOutlineCollapsed(true)}
                    title="收起目录"
                  >
                    <ChevronLeft size={14} />
                  </button>
                </div>
                <div className="p-4 pt-2">
                  <NoteOutline content={note.content} />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Main content */}
        <div className="flex-1 overflow-y-auto p-8 scrollbar-thin">
          <div className="note-content max-w-3xl mx-auto">
            <NoteEditor note={note} isEditing={isEditing} onSave={handleSave} />
          </div>
        </div>

        {/* Right panel */}
        {showRightPanel && (
          <div className="w-64 bg-white border-l border-border overflow-y-auto scrollbar-thin flex-shrink-0">
            <div className="flex border-b border-border">
              {(['tags', 'ai', 'related'] as const).map((tab) => (
                <button
                  key={tab}
                  className={`flex-1 py-2.5 text-xs font-medium transition-colors ${
                    showRightPanel === tab
                      ? 'text-mint-600 border-b-2 border-mint-500'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                  onClick={() => setShowRightPanel(tab)}
                >
                  {tab === 'tags' ? '标签管理' : tab === 'ai' ? 'AI 解析' : '相关笔记'}
                </button>
              ))}
            </div>

            <div className="p-4">
              {showRightPanel === 'tags' && (
                <div>
                  <p className="text-xs font-medium text-text-secondary mb-3">标签管理</p>
                  <TagManager
                    tags={tags}
                    onChange={(t) => {
                      setTags(t)
                      store.updateNote(note.id, { tags: t })
                    }}
                  />
                </div>
              )}

              {showRightPanel === 'ai' && (
                <div>
                  <p className="text-xs font-medium text-text-secondary mb-3">AI 解析</p>
                  <p className="text-xs text-text-secondary mb-2">
                    {note.isParsed
                      ? '该笔记已经过 AI 解析'
                      : '该笔记尚未经过 AI 解析'}
                  </p>
                  {note.isParsed && (
                    <div className="space-y-2">
                      <div className="bg-mint-50 rounded-xl p-3 text-xs">
                        <span className="font-medium text-mint-700">核心主题</span>
                        <p className="mt-1 text-text-secondary">
                          该笔记涵盖了 {note.tags.join('、')} 相关知识点
                        </p>
                      </div>
                      <div className="bg-mint-50 rounded-xl p-3 text-xs">
                        <span className="font-medium text-mint-700">难度评估</span>
                        <p className="mt-1 text-text-secondary">中等</p>
                      </div>
                    </div>
                  )}
                  <button
                    className="mt-3 w-full btn-primary text-xs !py-2"
                    onClick={() => store.updateNote(note.id, { isParsed: true })}
                  >
                    重新解析
                  </button>
                </div>
              )}

              {showRightPanel === 'related' && (
                <div>
                  <p className="text-xs font-medium text-text-secondary mb-3">相关笔记</p>
                  {relatedNotes.length === 0 ? (
                    <p className="text-xs text-text-secondary">暂无相关笔记</p>
                  ) : (
                    <div className="space-y-2">
                      {relatedNotes.map((n) => (
                        <div
                          key={n.id}
                          className="p-3 rounded-xl bg-slate-50 cursor-pointer hover:bg-mint-50 transition-colors"
                          onClick={() => navigate(`/note/${n.id}`)}
                        >
                          <p className="text-xs font-medium text-card-title truncate">
                            {n.title}
                          </p>
                          <p className="text-xs text-text-secondary mt-0.5 truncate">{n.summary}</p>
                        </div>
                      ))}
                    </div>
                  )}
                  <button
                    className="mt-3 w-full btn-primary text-xs !py-2"
                    onClick={() => navigate('/note/new')}
                  >
                    新增学习笔记
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Tag search modal */}
      {showTagSearch && (
        <TagSearchModal
          onClose={() => setShowTagSearch(false)}
          noteId={note.id}
        />
      )}
    </div>
  )
}
