import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Search, X, Star, Settings } from 'lucide-react'
import { store } from '../data/store'
import type { Question } from '../types'

const tagColors: Record<string, string> = {
  '英语': '#6AB080',
  '学术写作': '#D4B060',
  '句式': '#6A9FCB',
  '方法论': '#9B75BB',
  '科研方法': '#D08F5A',
  '数据分析': '#5FABA0',
  '逻辑思维': '#D48595',
  '文献阅读': '#89A39A',
  '数据结构': '#6A9FCB',
  '链表': '#6AB080',
  '算法': '#9B75BB',
  '栈': '#D4B060',
  '排序': '#D08F5A',
  '二叉树': '#5FABA0',
  '机器学习': '#89A39A',
  '回归': '#D48595',
  '决策树': '#D4B060',
  '操作系统': '#6AB080',
  '计算机网络': '#6A9FCB',
}

function getTagColor(tag: string): string {
  return tagColors[tag] || '#9CA3A0'
}

export default function QuestionSearchPage() {
  const { id: noteId } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const note = store.getNote(noteId ?? '')

  const [query, setQuery] = useState('')
  const [selectedTags, setSelectedTags] = useState<string[]>(note?.tags ?? [])
  const [results] = useState<Question[]>(() => store.getQuestions())
  const [starred, setStarred] = useState<Set<string>>(new Set())

  const allQuestions = store.getQuestions()
  const allTags = [...new Set(allQuestions.flatMap((q) => q.tags))]

  const tagCounts: Record<string, number> = {}
  allQuestions.forEach((q) => {
    q.tags.forEach((t) => {
      tagCounts[t] = (tagCounts[t] || 0) + 1
    })
  })

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    )
  }

  const clearTags = () => setSelectedTags([])

  const toggleStar = (id: string) => {
    setStarred((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  // Filter results based on selected tags + query
  const filtered = results.filter((q) => {
    const matchTags = selectedTags.length === 0 || selectedTags.some((t) => q.tags.includes(t))
    const matchQuery = !query || q.title.includes(query) || q.stem.includes(query)
    return matchTags && matchQuery
  })

  const typeStyle = (type?: string) => {
    switch (type) {
      case '单选题':
        return 'bg-[#E8F2E8] text-[#4F7A4F]'
      case '填空题':
        return 'bg-[#F5F0E0] text-[#8A7A4F]'
      case '简答题':
        return 'bg-[#F5E8E0] text-[#8A6A4F]'
      default:
        return 'bg-[#EEEEEE] text-[#666666]'
    }
  }

  const difficultyColor = (d: Question['difficulty']) => {
    switch (d) {
      case '基础':
        return 'text-[#4F8A5B]'
      case '中等':
        return 'text-[#A77736]'
      case '提高':
        return 'text-[#8A4F4F]'
    }
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Top bar */}
      <div className="h-14 bg-white border-b border-[#D8E5D8] flex items-center px-4 gap-3 flex-shrink-0">
        <button className="btn-ghost !p-2" onClick={() => navigate(`/note/${noteId}`)}>
          <ArrowLeft size={18} />
        </button>
        <h1 className="text-base font-semibold text-[#1E3A2A]">标签检索题库</h1>
        {note && (
          <span className="text-xs text-text-secondary/70 bg-mint-50 px-2 py-0.5 rounded">
            来自：{note.title}
          </span>
        )}
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left tag bar */}
        <div className="w-[200px] bg-[#FAFCFA] border-r border-[#D8E5D8] flex flex-col flex-shrink-0">
          <div className="flex-1 p-4 overflow-y-auto scrollbar-thin">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider">
                全部标签
              </p>
              <span className="text-xs text-text-secondary/50">{allTags.length}</span>
            </div>
            <div className="space-y-0.5">
              {allTags.map((tag) => {
                const isSelected = selectedTags.includes(tag)
                return (
                  <button
                    key={tag}
                    className={`w-full flex items-center gap-2.5 px-3 rounded-xl text-sm transition-all duration-150 relative ${
                      isSelected
                        ? 'bg-[#F6F0E2] font-medium'
                        : 'hover:bg-[#F2F7F1]'
                    }`}
                    style={{ height: '36px' }}
                    onClick={() => toggleTag(tag)}
                  >
                    {isSelected && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-[#D6B873] rounded-r" />
                    )}
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ backgroundColor: getTagColor(tag) }}
                    />
                    <span className={`flex-1 text-left truncate ${isSelected ? 'text-[#3D3526]' : 'text-[#536052]'}`}>
                      {tag}
                    </span>
                    <span className={`text-xs ${isSelected ? 'text-[#536052]' : 'text-[#536052]/50'}`}>
                      {tagCounts[tag] || 0}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Manage tags at bottom */}
          <div className="p-3 border-t border-[#D8E5D8]">
            <button
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-[#536052]/60 hover:bg-[#F2F7F1] hover:text-[#536052] transition-colors"
            >
              <Settings size={14} />
              管理标签
            </button>
          </div>
        </div>

        {/* Right content area */}
        <div className="flex-1 bg-[#FBFDFB] overflow-y-auto scrollbar-thin">
          <div className="p-6">
            {/* Selected tags bar */}
            {selectedTags.length > 0 && (
              <div className="flex items-center flex-wrap gap-2 mb-4">
                <span className="text-xs text-[#536052]/70 mr-1">已选择标签：</span>
                {selectedTags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs bg-[#F5F7F2] text-[#536052] border border-[#E5EDE5]"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: getTagColor(tag) }}
                    />
                    {tag}
                    <button
                      className="ml-0.5 text-[#536052]/40 hover:text-[#536052] transition-colors"
                      onClick={() => toggleTag(tag)}
                    >
                      <X size={12} />
                    </button>
                  </span>
                ))}
                <button
                  className="text-xs text-[#536052]/50 hover:text-[#536052] ml-1 transition-colors"
                  onClick={clearTags}
                >
                  清空
                </button>
              </div>
            )}

            {/* Result count */}
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-text-secondary">
                共找到{' '}
                <span className="font-semibold text-[#2F7A4D]">{filtered.length}</span>{' '}
                道题目
              </p>
              <div className="flex items-center gap-2">
                <button className="px-3 py-1.5 bg-white border border-[#E5EDE5] rounded-xl text-xs text-text-secondary hover:bg-[#F5F7F5] transition-colors flex items-center gap-1.5">
                  综合排序
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
                </button>
              </div>
            </div>

            {/* Question cards */}
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-text-secondary">
                <Search size={40} className="mb-3 opacity-30" />
                <p>没有找到匹配的题目</p>
                <p className="text-xs mt-1">试试更换关键词或标签</p>
              </div>
            ) : (
              <div className="space-y-3 max-w-4xl">
                {filtered.map((q) => (
                  <div
                    key={q.id}
                    className="bg-white rounded-2xl border border-[#E5EDE5] p-4 hover:shadow-sm transition-all duration-200 cursor-pointer"
                    onClick={() => navigate(`/question/${q.id}?noteId=${noteId}`)}
                  >
                    <div className="flex items-start gap-4">
                      {/* Left: type label */}
                      <div className="flex-shrink-0 pt-0.5">
                        <span
                          className={`inline-block text-[11px] font-medium px-2.5 py-1 rounded-lg ${typeStyle(q.type)}`}
                        >
                          {q.type || '题目'}
                        </span>
                      </div>

                      {/* Middle: stem + tags */}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-text-primary leading-relaxed line-clamp-2">
                          {q.stem}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 mt-2.5">
                          {q.tags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center gap-1 text-xs text-[#536052]/70"
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full"
                                style={{ backgroundColor: getTagColor(tag) }}
                              />
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Right: difficulty + star */}
                      <div className="flex-shrink-0 flex flex-col items-end gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleStar(q.id)
                          }}
                          className="transition-colors"
                        >
                          <Star
                            size={16}
                            className={
                              starred.has(q.id)
                                ? 'fill-[#C8B06A] text-[#C8B06A]'
                                : 'text-[#CDD8CD] hover:text-[#C8B06A]'
                            }
                          />
                        </button>
                        <span className={`text-xs font-medium whitespace-nowrap ${difficultyColor(q.difficulty)}`}>
                          {q.difficulty}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
