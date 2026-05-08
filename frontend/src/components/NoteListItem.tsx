import { useNavigate } from 'react-router-dom'
import type { Note } from '../types'

/**
 * Strip common markdown syntax and extract readable preview text.
 */
function stripMarkdown(text: string): string {
  return text
    // Remove frontmatter
    .replace(/^---[\s\S]*?---\n*/m, '')
    // Remove heading markers
    .replace(/#{1,6}\s*/g, '')
    // Remove bold/italic
    .replace(/(\*{1,3}|_{1,3})/g, '')
    // Remove markdown links — keep link text
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    // Remove images
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    // Remove inline code backticks
    .replace(/`{1,3}/g, '')
    // Remove horizontal rules
    .replace(/^[-*_]{3,}\s*$/gm, '')
    // Remove blockquote markers
    .replace(/^>\s*/gm, '')
    // Remove list markers ( -, *, 1., etc.)
    .replace(/^[\s]*[-*+]\s+/gm, '')
    .replace(/^[\s]*\d+\.\s+/gm, '')
    // Collapse multiple blank lines
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

/**
 * Extract a clean preview snippet from note content.
 * Takes first ~100 meaningful characters after stripping markdown.
 */
function getPreviewText(content: string, maxLen = 120): string {
  const cleaned = stripMarkdown(content)
  // Find first paragraph that has real content
  const paragraphs = cleaned.split(/\n+/).filter((p) => p.trim().length > 10)
  const text = paragraphs.length > 0 ? paragraphs.join(' ') : cleaned

  if (text.length <= maxLen) return text

  // Try to break at a sentence boundary or space near maxLen
  const truncated = text.slice(0, maxLen)
  const lastSpace = truncated.lastIndexOf(' ')
  const breakAt = lastSpace > maxLen * 0.8 ? lastSpace : maxLen
  return text.slice(0, breakAt) + '…'
}

function formatDate(iso: string): string {
  const d = new Date(iso)
  const now = new Date()
  const diffDays = Math.floor((now.getTime() - d.getTime()) / 86400000)
  if (diffDays === 0) return '今天'
  if (diffDays === 1) return '昨天'
  if (diffDays < 7) return `${diffDays} 天前`
  return d.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })
}

export default function NoteListItem({ note }: { note: Note }) {
  const navigate = useNavigate()
  const previewText = getPreviewText(note.content)

  return (
    <div
      className="rounded-xl border border-border bg-white overflow-hidden flex flex-col cursor-pointer hover:shadow-sm transition-all duration-200 w-full max-w-[350px] mx-auto"
      style={{ height: '300px' }}
      onClick={() => navigate(`/note/${note.id}`)}
    >
      {/* Preview area — flex-1 fills remaining space */}
      <div className="flex-1 p-4 overflow-hidden">
        <div className="text-xs text-text-secondary/80 leading-relaxed line-clamp-[7]">
          {previewText || note.summary}
        </div>
      </div>

      {/* Info bar — fixed bottom section with tinted background */}
      <div className="shrink-0 border-t border-border bg-mint-50/50 px-4 py-3">
        <h4 className="text-sm font-medium text-card-title truncate">
          {note.title}
        </h4>
        <div className="flex items-center justify-between mt-1.5">
          <div className="flex items-center gap-1 min-w-0 flex-1 mr-2 flex-nowrap overflow-hidden">
            {note.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-1.5 py-0.5 rounded-md text-[11px] font-medium bg-mint-50 text-mint-700 border border-mint-200 shrink-0"
              >
                {tag}
              </span>
            ))}
            {note.tags.length > 2 && (
              <span className="text-[11px] text-text-secondary/50 whitespace-nowrap shrink-0">
                +{note.tags.length - 2}
              </span>
            )}
          </div>
          <span className="text-xs text-text-secondary/60 whitespace-nowrap shrink-0">
            {formatDate(note.updatedAt)}
          </span>
        </div>
      </div>
    </div>
  )
}
