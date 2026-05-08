import { useState } from 'react'
import { X } from 'lucide-react'

interface AnalysisModalProps {
  open: boolean
  onClose: () => void
  selectedText: string
  onAddToNote?: (text: string, analysis: string) => void
}

export default function AnalysisModal({ open, onClose, selectedText, onAddToNote }: AnalysisModalProps) {
  const [added, setAdded] = useState(false)

  if (!open) return null

  const mockAnalysis =
    '该知识点是计算机科学中的重要基础概念。理解这一概念有助于建立更完整的知识体系，建议结合实际例子加深理解。在学习过程中，可以尝试将理论应用到具体问题中。'

  const handleAddToNote = () => {
    if (onAddToNote) {
      onAddToNote(selectedText, mockAnalysis)
      setAdded(true)
      setTimeout(() => {
        setAdded(false)
        onClose()
      }, 800)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-xl max-w-md w-full mx-4 animate-in zoom-in-95 fade-in duration-200 border border-analysis/20">
        <button
          className="absolute top-4 right-4 text-text-secondary hover:text-text-primary transition-colors"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <div className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-analysis" />
            <h3 className="text-lg font-semibold text-text-primary">AI 解析</h3>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-xs font-medium text-text-secondary mb-1">选中文本</p>
              <div className="bg-slate-50 rounded-xl p-3 text-sm text-text-primary border border-slate-100">
                "{selectedText}"
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-text-secondary mb-1">解析内容</p>
              <div className="bg-analysis/5 rounded-xl p-3 text-sm text-text-primary border border-analysis/10">
                {mockAnalysis}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="tag-pill text-xs">数据结构</span>
              <span className="tag-pill text-xs">基础概念</span>
              <span className="tag-pill text-xs">学习建议</span>
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button className="btn-secondary flex-1" onClick={onClose}>
              关闭
            </button>
            <button
              className={`btn-primary flex-1 transition-all ${added ? 'bg-green-500' : ''}`}
              onClick={handleAddToNote}
            >
              {added ? '已添加 ✓' : '加入笔记'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
