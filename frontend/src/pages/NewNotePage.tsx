import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Sparkles, Save } from 'lucide-react'
import { store } from '../data/store'
import TagManager from '../components/TagManager'

export default function NewNotePage() {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [tags, setTags] = useState<string[]>([])
  const [folderId, setFolderId] = useState(store.getFolders()[0]?.id ?? '')

  const folders = store.getFolders()

  const handleSave = () => {
    if (!title.trim() || !content.trim()) return
    const note = store.addNote({
      folderId: folderId || (store.getFolders()[0]?.id ?? ''),
      title: title.trim(),
      summary: content.trim().slice(0, 100),
      content: content.trim(),
      tags,
      isParsed: false,
    })
    navigate(`/note/${note.id}`)
  }

  const handleAISummary = () => {
    const mockSummary = 'AI 将自动从你的笔记中提取关键知识点，生成结构化总结，并建议相关标签。'
    setContent((prev) => prev + '\n\n---\n> 🤖 AI 总结：' + mockSummary)
    if (!tags.includes('AI总结')) {
      setTags([...tags, 'AI总结'])
    }
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="h-14 bg-white border-b border-border flex items-center px-4 gap-3 flex-shrink-0">
        <button className="btn-ghost !p-2" onClick={() => navigate(-1)}>
          <ArrowLeft size={18} />
        </button>
        <h1 className="text-lg font-semibold text-heading">新建笔记</h1>
        <div className="flex-1" />
        <button
          className="btn-secondary !py-1.5 text-sm flex items-center gap-1.5"
          onClick={handleAISummary}
        >
          <Sparkles size={14} className="text-amber-500" />
          AI 总结
        </button>
        <button
          className="btn-primary !py-1.5 text-sm flex items-center gap-1.5"
          onClick={handleSave}
          disabled={!title.trim() || !content.trim()}
        >
          <Save size={14} />
          保存
        </button>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 overflow-y-auto p-8 scrollbar-thin">
          <div className="max-w-3xl mx-auto">
            <input
              className="w-full text-2xl font-semibold px-0 py-3 border-0 bg-transparent focus:outline-none text-heading placeholder:text-text-secondary/40"
              placeholder="笔记标题"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              className="w-full min-h-[400px] px-0 py-2 border-0 bg-transparent focus:outline-none resize-none text-sm leading-relaxed text-text-primary placeholder:text-text-secondary/40"
              placeholder="开始记录你的想法……"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
        </div>

        <div className="w-64 bg-white border-l border-border p-4 overflow-y-auto scrollbar-thin flex-shrink-0 space-y-6">
          <div>
            <p className="text-xs font-medium text-text-secondary mb-2">标签</p>
            <TagManager tags={tags} onChange={setTags} />
          </div>

          <div>
            <p className="text-xs font-medium text-text-secondary mb-2">文件夹</p>
            <select
              className="input-field text-sm"
              value={folderId}
              onChange={(e) => setFolderId(e.target.value)}
            >
              {folders.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}
