import { useState } from 'react'
import { useParams, useSearchParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, BookmarkCheck, Bookmark } from 'lucide-react'
import { store } from '../data/store'
import TagPill from '../components/TagPill'
import QuestionAnalysisModal from '../components/QuestionAnalysisModal'

export default function QuestionPracticePage() {
  const { questionId } = useParams<{ questionId: string }>()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const noteId = searchParams.get('noteId')

  const question = store.getQuestion(questionId ?? '')
  const [showAnalysis, setShowAnalysis] = useState(false)
  const [inBank, setInBank] = useState(() =>
    question ? store.isQuestionInBank(question.id) : false
  )
  const [bankFeedback, setBankFeedback] = useState('')

  if (!question) {
    return (
      <div className="flex-1 flex items-center justify-center text-text-secondary">
        题目不存在
      </div>
    )
  }

  const handleAddToBank = () => {
    store.addQuestionToBank(question.id)
    setInBank(true)
    setBankFeedback('已加入本题库 ✓')
    setTimeout(() => setBankFeedback(''), 1500)
  }

  const difficultyColor = (d: string) => {
    switch (d) {
      case '基础': return 'bg-mint-100 text-mint-700'
      case '中等': return 'bg-accent-blue/10 text-accent-blue'
      case '提高': return 'bg-accent-coral/10 text-accent-coral'
    }
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Top bar */}
      <div className="h-14 bg-white border-b border-border flex items-center px-4 gap-3 flex-shrink-0">
        <button
          className="btn-ghost !p-2"
          onClick={() => {
            if (noteId) {
              navigate(`/note/${noteId}/questions`)
            } else {
              navigate(-1)
            }
          }}
        >
          <ArrowLeft size={18} />
        </button>
        <div className="flex-1 min-w-0">
          <h1 className="text-base font-semibold text-heading truncate">
            {question.title}
          </h1>
          <div className="flex items-center gap-1.5 mt-0.5">
            {question.tags.map((tag) => (
              <span key={tag} className="text-[10px] text-text-secondary">{tag}</span>
            ))}
            <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${difficultyColor(question.difficulty)}`}>
              {question.difficulty}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            className="text-sm font-semibold text-mint-700 hover:text-mint-800 hover:bg-mint-50 px-3 py-1.5 rounded-lg transition-colors"
            onClick={() => setShowAnalysis(true)}
          >
            解析
          </button>
          <button
            className={`text-sm font-semibold px-3 py-1.5 rounded-lg transition-colors ${
              inBank
                ? 'text-mint-600 bg-mint-50'
                : 'text-mint-700 hover:text-mint-800 hover:bg-mint-50'
            }`}
            onClick={handleAddToBank}
          >
            {inBank ? (
              <span className="flex items-center gap-1">
                <BookmarkCheck size={15} />
                已入库
              </span>
            ) : (
              <span className="flex items-center gap-1">
                <Bookmark size={15} />
                加入本题库
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Question stem */}
          <div className="bg-white rounded-2xl border border-border p-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs font-semibold text-text-secondary/60 uppercase tracking-wider">
                题目
              </span>
              {bankFeedback && (
                <span className="text-xs text-mint-600 font-medium animate-pulse">
                  {bankFeedback}
                </span>
              )}
            </div>
            <div className="text-sm text-text-primary whitespace-pre-line leading-relaxed">
              {question.stem}
            </div>
            <div className="flex flex-wrap gap-1.5 mt-4">
              {question.tags.map((tag) => (
                <TagPill key={tag} name={tag} />
              ))}
              <span
                className={`text-xs font-medium px-2.5 py-1 rounded-full ${difficultyColor(question.difficulty)}`}
              >
                {question.difficulty}
              </span>
            </div>
          </div>

          {/* Whiteboard area */}
          <div className="bg-white rounded-2xl border border-border overflow-hidden">
            <div className="px-4 py-2.5 border-b border-border bg-mint-50/30">
              <span className="text-xs font-medium text-text-secondary">白板</span>
            </div>
            <textarea
              className="w-full bg-white p-4 text-sm text-text-primary leading-relaxed resize-y border-0 focus:outline-none focus:ring-2 focus:ring-mint-400/40 focus:ring-inset min-h-[280px] transition-all duration-200"
              placeholder="在这里写下你的推导、草稿或答案……"
              style={{ minHeight: '280px' }}
            />
          </div>
        </div>
      </div>

      {/* Analysis modal */}
      <QuestionAnalysisModal
        open={showAnalysis}
        onClose={() => setShowAnalysis(false)}
        question={question}
      />
    </div>
  )
}
