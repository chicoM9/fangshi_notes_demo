import { useState, useRef, useEffect } from 'react'
import type { Note } from '../types'
import TagManager from './TagManager'
import AnalysisModal from './AnalysisModal'

interface NoteEditorProps {
  note: Note
  isEditing: boolean
  onSave: (data: { title: string; content: string; tags: string[] }) => void
}

export default function NoteEditor({ note, isEditing, onSave }: NoteEditorProps) {
  const [title, setTitle] = useState(note.title)
  const [content, setContent] = useState(note.content)
  const [tags, setTags] = useState(note.tags)
  const [selectedText, setSelectedText] = useState('')
  const [showFloatMenu, setShowFloatMenu] = useState({ x: 0, y: 0, visible: false })
  const [analysisOpen, setAnalysisOpen] = useState(false)
  const contentRef = useRef<HTMLTextAreaElement>(null)
  const previewRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setTitle(note.title)
    setContent(note.content)
    setTags(note.tags)
  }, [note])

  const handleSave = () => {
    onSave({ title, content, tags })
  }

  const handleTextSelect = () => {
    const selection = window.getSelection()
    const text = selection?.toString().trim()
    if (text && text.length > 0) {
      setSelectedText(text)
      const range = selection?.getRangeAt(0)
      const rect = range?.getBoundingClientRect()
      if (rect) {
        setShowFloatMenu({
          x: rect.left + rect.width / 2,
          y: rect.top - 10,
          visible: true,
        })
      }
    }
  }

  const handleAddAnalysisToNote = (text: string, analysis: string) => {
    setContent((prev) => prev + `\n\n---\n> 解析：${text}\n> ${analysis}`)
  }

  function slugifyHeading(text: string, index?: number) {
    return text.trim().toLowerCase().replace(/[^\w一-龥]+/g, '-').replace(/^-+|-+$/g, '') + (index !== undefined ? '-' + index : '')
  }

  // Simple markdown rendering for preview
  const renderPreview = (md: string) => {
    let headingIndex = 0
    return md
      // Headings — single pass with shared index matching NoteOutline
      .replace(/^(#{1,3}) (.+)$/gm, (_, hashes, text) => {
        const id = slugifyHeading(text, headingIndex++)
        const level = hashes.length
        const cls = level === 1
          ? 'text-xl font-bold mt-6 mb-3'
          : level === 2
            ? 'text-lg font-semibold mt-6 mb-3'
            : 'text-base font-semibold mt-4 mb-2'
        return `<h${level} id="${id}" class="${cls} scroll-mt-24">${text}</h${level}>`
      })
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/^- (.+)$/gm, '<li class="ml-4 list-disc text-sm">$1</li>')
      .replace(/^\d\. (.+)$/gm, '<li class="ml-4 list-decimal text-sm">$1</li>')
      .replace(/\n\n/g, '</p><p class="text-sm leading-relaxed my-2">')
      .replace(/\n/g, '<br/>')
  }

  return (
    <div>
      {isEditing ? (
        <div className="space-y-4">
          <input
            className="w-full text-xl font-semibold px-0 py-2 border-0 bg-transparent focus:outline-none text-heading placeholder:text-text-secondary/40"
            placeholder="笔记标题"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            ref={contentRef}
            className="w-full min-h-[400px] px-0 py-2 border-0 bg-transparent focus:outline-none resize-none text-sm leading-relaxed text-text-primary placeholder:text-text-secondary/40"
            placeholder="开始记录你的想法……"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onMouseUp={handleTextSelect}
          />
          <div className="border-t border-border pt-4">
            <p className="text-xs font-medium text-text-secondary mb-2">标签</p>
            <TagManager tags={tags} onChange={setTags} />
          </div>
          <div className="flex gap-2">
            <button className="btn-primary" onClick={handleSave}>保存</button>
            <button className="btn-secondary" onClick={() => onSave({ title, content, tags })}>取消</button>
          </div>
        </div>
      ) : (
        <div
          ref={previewRef}
          className="prose prose-sm max-w-none"
          onMouseUp={handleTextSelect}
        >
          <h1 className="text-xl font-semibold text-heading mb-4">{title}</h1>
          <div
            className="text-sm leading-relaxed text-text-primary space-y-3"
            dangerouslySetInnerHTML={{ __html: renderPreview(content) }}
          />
        </div>
      )}

      {!isEditing && showFloatMenu.visible && selectedText && (
        <div
          className="fixed z-40 bg-white rounded-xl shadow-lg border border-border p-1.5 flex items-center gap-1"
          style={{
            left: Math.max(0, showFloatMenu.x - 80),
            top: showFloatMenu.y - 40,
          }}
        >
          <button
            className="btn-ghost !py-1 !px-2 text-xs"
            onClick={() => {
              setAnalysisOpen(true)
              setShowFloatMenu({ ...showFloatMenu, visible: false })
            }}
          >
            解析
          </button>
          <button
            className="btn-ghost !py-1 !px-2 text-xs"
            onClick={() => {
              setShowFloatMenu({ ...showFloatMenu, visible: false })
            }}
          >
            高亮
          </button>
          <button
            className="btn-ghost !py-1 !px-2 text-xs"
            onClick={() => {
              setShowFloatMenu({ ...showFloatMenu, visible: false })
            }}
          >
            添加标签
          </button>
        </div>
      )}

      <AnalysisModal
        open={analysisOpen}
        onClose={() => setAnalysisOpen(false)}
        selectedText={selectedText}
        onAddToNote={handleAddAnalysisToNote}
      />
    </div>
  )
}
