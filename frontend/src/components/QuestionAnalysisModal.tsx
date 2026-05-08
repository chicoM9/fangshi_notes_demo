import { X } from 'lucide-react'
import type { Question } from '../types'

interface QuestionAnalysisModalProps {
  open: boolean
  onClose: () => void
  question: Question | null
}

export default function QuestionAnalysisModal({ open, onClose, question }: QuestionAnalysisModalProps) {
  if (!open || !question) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] overflow-y-auto">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-[720px] mx-4 border border-accent-coral/20 animate-in fade-in zoom-in-95 duration-200 max-h-[80vh] overflow-y-auto">
        <button
          className="absolute top-4 right-4 text-text-secondary hover:text-text-primary transition-colors z-10"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <div className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-accent-coral" />
            <h3 className="text-lg font-semibold text-heading">题目解析</h3>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {question.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-mint-50 text-mint-700 border border-mint-200"
              >
                {tag}
              </span>
            ))}
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                question.difficulty === '基础'
                  ? 'bg-mint-100 text-mint-700'
                  : question.difficulty === '中等'
                  ? 'bg-accent-blue/10 text-accent-blue'
                  : 'bg-accent-coral/10 text-accent-coral'
              }`}
            >
              {question.difficulty}
            </span>
          </div>

          <div className="space-y-6">
            {/* Question stem */}
            <div>
              <p className="text-xs font-medium text-text-secondary mb-2">题目</p>
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                <p className="text-sm text-text-primary whitespace-pre-line leading-relaxed">
                  {question.stem}
                </p>
              </div>
            </div>

            {/* Answer */}
            {question.answer && (
              <div>
                <p className="text-xs font-medium text-text-secondary mb-2">答案</p>
                <div className="bg-mint-50 rounded-xl p-4 border border-mint-100">
                  <p className="text-sm text-text-primary whitespace-pre-line leading-relaxed">
                    {question.answer}
                  </p>
                </div>
              </div>
            )}

            {/* Analysis */}
            <div>
              <p className="text-xs font-medium text-text-secondary mb-2">解题步骤与易错点</p>
              <div className="bg-accent-coral/5 rounded-xl p-4 border border-accent-coral/10">
                <div className="text-sm text-text-primary whitespace-pre-line leading-relaxed">
                  {question.analysis}
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end mt-6 pt-4 border-t border-border">
            <button className="btn-primary" onClick={onClose}>
              关闭
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
