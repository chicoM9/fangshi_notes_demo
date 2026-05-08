import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TagManager from './TagManager'
import { store } from '../data/store'

const steps = [
  {
    title: '学习阶段',
    question: '你现在处在哪个学习阶段？',
    key: 'stage' as const,
    options: ['大学', '高中', '考研 / 升学备考', '职业考试', '自主学习', '其他'],
    multi: false,
  },
  {
    title: '使用场景',
    question: '你主要用方式笔记做什么？',
    key: 'scenario' as const,
    options: ['课程笔记', '复习备考', '错题整理', '题库练习', '项目资料', '阅读摘录', '论文 / 报告整理'],
    multi: false,
  },
  {
    title: '内容偏好',
    question: '你希望重点管理哪些内容？',
    key: 'goals' as const,
    options: ['知识点', '课堂笔记', '题目', '错题', '公式', '代码', '英语词汇', '论文资料'],
    multi: true,
  },
  {
    title: '学习方式',
    question: '你更偏好的学习方式是什么？',
    key: 'studyPreference' as const,
    options: ['先看总结', '按章节学习', '通过题目巩固', '通过标签检索', 'AI 帮我提炼重点', '我自己整理为主'],
    multi: false,
  },
  {
    title: '关注学科',
    question: '选择你的关注学科和标签',
    key: 'tags' as const,
    options: [],
    multi: false,
  },
]

const defaultTags = [
  '数据结构', '算法', '机器学习', '线性代数', '英语',
  '写作', '操作系统', '计算机网络', '经济学', '数学分析',
]

export default function OnboardingForm() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [stage, setStage] = useState('')
  const [scenario, setScenario] = useState('')
  const [goals, setGoals] = useState<string[]>([])
  const [studyPreference, setStudyPreference] = useState('')
  const [tags, setTags] = useState<string[]>([])

  const current = steps[step]

  const canProceed = () => {
    if (step === 0) return !!stage
    if (step === 1) return !!scenario
    if (step === 2) return goals.length > 0
    if (step === 3) return !!studyPreference
    if (step === 4) return true
    return false
  }

  const handleNext = () => {
    if (!canProceed()) return
    if (step < steps.length - 1) {
      setStep(step + 1)
    } else {
      handleConfirm()
    }
  }

  const handleConfirm = () => {
    store.updateUser({
      stage: stage || '大学',
      scenario,
      goals,
      studyPreference,
      tags,
    })
    store.setOnboardingDone()
    navigate('/profile-card')
  }

  const handleSkip = () => {
    store.updateUser({ tags, stage: stage || '大学' })
    store.setOnboardingDone()
    navigate('/home')
  }

  const toggleGoal = (goal: string) => {
    if (goals.includes(goal)) {
      setGoals(goals.filter((g) => g !== goal))
    } else {
      setGoals([...goals, goal])
    }
  }

  const progress = ((step + 1) / steps.length) * 100

  const speechBubble = (text: string) => (
    <div className="relative bg-white border-2 border-mint-200 rounded-2xl p-4 shadow-sm">
      <div className="absolute -left-3 top-5 w-4 h-4 bg-white border-l-2 border-b-2 border-mint-200 -rotate-45" />
      <p className="text-sm font-medium text-text-primary leading-relaxed">{text}</p>
    </div>
  )

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Progress bar */}
        <div className="w-full h-1 bg-mint-100 rounded-full mb-8 overflow-hidden">
          <div
            className="h-full bg-mint-500 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-border p-8">
          {/* Logo + Question */}
          <div className="flex items-start gap-4 mb-8">
            <div className="flex-shrink-0">
              <div className="w-14 h-14 bg-mint-100 rounded-2xl flex items-center justify-center shadow-sm">
                <img src="/fangshi-logo.svg" alt="" width={32} height={32} />
              </div>
            </div>
            <div className="flex-1">
              {speechBubble(current.question)}
            </div>
          </div>

          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-6">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`flex items-center gap-1.5 text-xs transition-colors duration-200 ${
                  i === step
                    ? 'text-mint-700 font-medium'
                    : i < step
                    ? 'text-mint-500'
                    : 'text-text-secondary/40'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    i === step
                      ? 'bg-mint-600 text-white'
                      : i < step
                      ? 'bg-mint-200 text-mint-700'
                      : 'bg-gray-100 text-text-secondary/40'
                  }`}
                >
                  {i < step ? '✓' : i + 1}
                </div>
                {i < steps.length - 1 && (
                  <div className={`w-6 h-px ${i < step ? 'bg-mint-300' : 'bg-gray-200'}`} />
                )}
              </div>
            ))}
          </div>

          {/* Options */}
          <div className="mb-8">
            {step === 0 && (
              <div className="grid grid-cols-2 gap-3">
                {current.options.map((opt) => (
                  <button
                    key={opt}
                    className={`py-3 px-4 rounded-xl text-sm font-medium transition-all border ${
                      stage === opt
                        ? 'bg-mint-600 text-white border-mint-600 shadow-sm'
                        : 'bg-white text-text-secondary border-border hover:border-mint-300 hover:bg-mint-50/50'
                    }`}
                    onClick={() => setStage(opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}

            {step === 1 && (
              <div className="grid grid-cols-2 gap-3">
                {current.options.map((opt) => (
                  <button
                    key={opt}
                    className={`py-3 px-4 rounded-xl text-sm font-medium transition-all border ${
                      scenario === opt
                        ? 'bg-mint-600 text-white border-mint-600 shadow-sm'
                        : 'bg-white text-text-secondary border-border hover:border-mint-300 hover:bg-mint-50/50'
                    }`}
                    onClick={() => setScenario(opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}

            {step === 2 && (
              <div className="flex flex-wrap gap-2">
                {current.options.map((opt) => (
                  <button
                    key={opt}
                    className={`py-2.5 px-4 rounded-xl text-sm font-medium transition-all border ${
                      goals.includes(opt)
                        ? 'bg-mint-600 text-white border-mint-600 shadow-sm'
                        : 'bg-white text-text-secondary border-border hover:border-mint-300 hover:bg-mint-50/50'
                    }`}
                    onClick={() => toggleGoal(opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}

            {step === 3 && (
              <div className="grid grid-cols-2 gap-3">
                {current.options.map((opt) => (
                  <button
                    key={opt}
                    className={`py-3 px-4 rounded-xl text-sm font-medium transition-all border ${
                      studyPreference === opt
                        ? 'bg-mint-600 text-white border-mint-600 shadow-sm'
                        : 'bg-white text-text-secondary border-border hover:border-mint-300 hover:bg-mint-50/50'
                    }`}
                    onClick={() => setStudyPreference(opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}

            {step === 4 && (
              <div>
                <p className="text-xs text-text-secondary mb-3">选择或添加你的关注学科：</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {defaultTags.map((tag) => (
                    <button
                      key={tag}
                      className={`py-1.5 px-3 rounded-full text-xs font-medium transition-all border ${
                        tags.includes(tag)
                          ? 'bg-mint-600 text-white border-mint-600'
                          : 'bg-white text-text-secondary border-border hover:border-mint-300'
                      }`}
                      onClick={() => {
                        if (tags.includes(tag)) {
                          setTags(tags.filter((t) => t !== tag))
                        } else {
                          setTags([...tags, tag])
                        }
                      }}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
                <TagManager tags={tags} onChange={setTags} />
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            {step > 0 ? (
              <button
                className="text-sm text-text-secondary hover:text-mint-600 transition-colors"
                onClick={() => setStep(step - 1)}
              >
                上一步
              </button>
            ) : (
              <div />
            )}

            <div className="flex gap-2">
              {step === steps.length - 1 ? (
                <button
                  className="btn-primary"
                  onClick={handleConfirm}
                >
                  完成
                </button>
              ) : (
                <button
                  className="btn-primary"
                  onClick={handleNext}
                  disabled={!canProceed()}
                >
                  下一步
                </button>
              )}
              <button
                className="text-sm text-text-secondary/50 hover:text-text-secondary transition-colors px-3 py-2"
                onClick={handleSkip}
              >
                跳过
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 mt-6">
          <img src="/fangshi-logo.svg" alt="" width={16} height={16} className="opacity-30" />
          <span className="text-xs text-text-secondary/30">方式笔记 — 了解你的学习偏好</span>
        </div>
      </div>
    </div>
  )
}
