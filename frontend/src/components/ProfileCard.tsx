import { useState, useRef, useCallback, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronDown, BookOpen, UserCircle, Settings2, Plus, Trash2, Check } from 'lucide-react'
import { mockProfiles } from '../data/mockData'
import AppAvatar from './AppAvatar'
import TagPill from './TagPill'
import type { UserProfile } from '../types'

export default function ProfileCard() {
  const navigate = useNavigate()
  const [profiles, setProfiles] = useState<UserProfile[]>([...mockProfiles])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [manageOpen, setManageOpen] = useState(false)
  const wheelLockRef = useRef(false)

  const goNext = useCallback(() => {
    if (wheelLockRef.current) return
    setCurrentIndex((i) => Math.min(i + 1, profiles.length - 1))
    wheelLockRef.current = true
    setTimeout(() => { wheelLockRef.current = false }, 400)
  }, [profiles.length])

  const goPrev = useCallback(() => {
    if (wheelLockRef.current) return
    setCurrentIndex((i) => Math.max(i - 1, 0))
    wheelLockRef.current = true
    setTimeout(() => { wheelLockRef.current = false }, 400)
  }, [])

  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      if (e.deltaY > 0) goNext()
      else goPrev()
    },
    [goNext, goPrev],
  )

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') goPrev()
      if (e.key === 'ArrowDown') goNext()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [goNext, goPrev])

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-4 relative overflow-hidden select-none">
      {/* Background decorative blurs */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-mint-400 blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-mint-300 blur-3xl" />
      </div>

      <div className="relative z-10 w-full flex flex-col items-center">
        {/* Top row: manage button aligned right */}
        <div className="w-full max-w-md flex justify-end mb-3">
          <button
            className="flex items-center gap-1.5 text-xs text-text-secondary/50 hover:text-mint-700 transition-colors px-2 py-1 rounded-lg hover:bg-mint-50"
            onClick={() => setManageOpen(true)}
          >
            <Settings2 size={14} />
            管理身份
          </button>
        </div>

        {/* Card stack container — only renders up to 3 cards */}
        <div
          className="relative w-full max-w-md mx-auto"
          style={{ height: '470px' }}
          onWheel={handleWheel}
        >
          {profiles.map((profile, index) => {
            const offset = index - currentIndex
            const absOffset = Math.abs(offset)
            // Only show 3 cards max: current + 1 above + 1 below
            if (absOffset > 1) return null

            const isActive = offset === 0
            // Softer scale: 1 → 0.94, opacity: 1 → 0.45
            const scale = isActive ? 1 : 0.94
            const translateY = offset * 40
            const opacity = isActive ? 1 : 0.45

            return (
              <div
                key={profile.id}
                className="absolute left-0 right-0 transition-all duration-300 ease-out cursor-pointer"
                style={{
                  top: '50%',
                  transform: `translateY(calc(-50% + ${translateY}px)) scale(${scale})`,
                  transformOrigin: 'center center',
                  opacity,
                  zIndex: isActive ? 10 : 5,
                }}
                onClick={() => { if (!isActive) setCurrentIndex(index) }}
              >
                <IdentityCard
                  profile={profile}
                  isActive={isActive}
                  onNavigate={navigate}
                />
              </div>
            )
          })}
        </div>

        {/* Down arrow */}
        <button
          className={`mt-2 p-2 rounded-full transition-all duration-300 ${
            currentIndex < profiles.length - 1
              ? 'text-mint-500 hover:bg-mint-50 hover:text-mint-700 cursor-pointer opacity-100'
              : 'text-mint-200 cursor-default opacity-30'
          }`}
          onClick={goNext}
          disabled={currentIndex === profiles.length - 1}
          aria-label="下一个身份"
        >
          <ChevronDown size={24} />
        </button>

        {/* Dots indicator */}
        <div className="flex items-center justify-center gap-2 mt-4">
          {profiles.map((_, i) => (
            <button
              key={i}
              className={`transition-all duration-300 rounded-full ${
                i === currentIndex
                  ? 'w-6 h-2 bg-mint-500'
                  : 'w-2 h-2 bg-mint-200 hover:bg-mint-300'
              }`}
              onClick={() => setCurrentIndex(i)}
              aria-label={`切换到第 ${i + 1} 个身份`}
            />
          ))}
        </div>

        <p className="text-xs text-text-secondary/30 mt-3">
          滚轮或方向键切换 · 共 {profiles.length} 个学习身份
        </p>
      </div>

      {/* Identity Management Modal */}
      <IdentityManageModal
        open={manageOpen}
        profiles={profiles}
        currentIndex={currentIndex}
        onClose={() => setManageOpen(false)}
        onSelect={(i) => { setCurrentIndex(i); setManageOpen(false) }}
        onDelete={(i) => {
          if (profiles.length <= 1) return
          const next = [...profiles]
          next.splice(i, 1)
          setProfiles(next)
          if (currentIndex >= next.length) setCurrentIndex(next.length - 1)
        }}
        onAdd={(name) => {
          const newProfile: UserProfile = {
            id: 'profile-' + Date.now(),
            name,
            stage: '自定义',
            description: '个性化学习身份',
            tags: [],
            focus: '开始记录你的学习',
            stats: { mastery: 0, activity: 0, reviewCount: 0 },
            studyPreference: '待设定',
          }
          setProfiles([...profiles, newProfile])
        }}
      />
    </div>
  )
}

/* ─── Identity Card ─────────────────────────────────────────────── */

function IdentityCard({
  profile,
  isActive,
  onNavigate,
}: {
  profile: UserProfile
  isActive: boolean
  onNavigate: (path: string) => void
}) {
  return (
    <div
      className={`bg-white rounded-2xl border border-border p-6 ${
        isActive ? 'shadow-lg shadow-mint-200/30' : 'shadow-sm'
      }`}
    >
      {/* Avatar + identity row */}
      <div className="flex items-center gap-4 mb-4">
        <AppAvatar size={64} frame="dark-square" />
        <div className="flex-1 min-w-0">
          <h2 className="text-lg font-semibold text-heading">{profile.name}</h2>
          <p className="text-sm text-text-secondary">{profile.stage}</p>
          <p className="text-xs text-text-secondary/60 mt-0.5">{profile.description}</p>
        </div>
      </div>

      {/* Tags */}
      {profile.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {profile.tags.map((tag) => (
            <TagPill key={tag} name={tag} />
          ))}
        </div>
      )}

      {/* Focus reminder */}
      <div className="bg-mint-50 rounded-xl px-4 py-2.5 mb-4">
        <p className="text-xs text-mint-700 font-medium">{profile.focus}</p>
      </div>

      {/* Stats bars */}
      <div className="space-y-2 mb-4">
        <StatBar label="掌握度" value={profile.stats.mastery} color="bg-mint-500" />
        <StatBar label="学习活跃度" value={profile.stats.activity} color="bg-accent-blue" />
        <div className="flex items-center justify-between text-xs text-text-secondary pt-1">
          <span>本周复习</span>
          <span className="font-medium text-mint-700">{profile.stats.reviewCount} 次</span>
        </div>
      </div>

      {/* Study preference */}
      <div className="text-xs text-text-secondary/60 mb-5 flex items-center gap-1.5">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-mint-400" />
        偏好：{profile.studyPreference}
      </div>

      {/* Action buttons */}
      <div className="flex gap-3">
        <button
          className="btn-primary flex-1 flex items-center justify-center gap-2"
          onClick={() => isActive && onNavigate('/home')}
          tabIndex={isActive ? 0 : -1}
        >
          <BookOpen size={16} />
          进入学习
        </button>
        <button
          className="btn-secondary flex-1 flex items-center justify-center gap-2"
          onClick={() => isActive && onNavigate('/profile-insight')}
          tabIndex={isActive ? 0 : -1}
        >
          <UserCircle size={16} />
          我的画像
        </button>
      </div>
    </div>
  )
}

/* ─── Stat Bar ─────────────────────────────────────────────────── */

function StatBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-text-secondary w-16 flex-shrink-0">{label}</span>
      <div className="flex-1 h-1.5 bg-mint-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${color}`}
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="text-xs font-medium text-text-secondary w-8 text-right">{value}%</span>
    </div>
  )
}

/* ─── Identity Management Modal ────────────────────────────────── */

function IdentityManageModal({
  open,
  profiles,
  currentIndex,
  onClose,
  onSelect,
  onDelete,
  onAdd,
}: {
  open: boolean
  profiles: UserProfile[]
  currentIndex: number
  onClose: () => void
  onSelect: (i: number) => void
  onDelete: (i: number) => void
  onAdd: (name: string) => void
}) {
  const [newName, setNewName] = useState('')
  const [adding, setAdding] = useState(false)

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/15" onClick={onClose} />
      <div className="relative bg-white rounded-2xl border border-border shadow-xl w-full max-w-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-heading">管理学习身份</h3>
          <button className="btn-ghost !p-1 !rounded-lg" onClick={onClose}>
            <span className="text-lg leading-none text-text-secondary">&times;</span>
          </button>
        </div>

        <div className="space-y-2 max-h-64 overflow-y-auto mb-4 scrollbar-thin">
          {profiles.map((p, i) => (
            <div
              key={p.id}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border transition-colors ${
                i === currentIndex
                  ? 'border-mint-400 bg-mint-50'
                  : 'border-border hover:border-mint-200'
              }`}
            >
              <button
                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                  i === currentIndex
                    ? 'border-mint-500'
                    : 'border-gray-300 hover:border-mint-400'
                }`}
                onClick={() => onSelect(i)}
              >
                {i === currentIndex && <Check size={10} className="text-mint-500" />}
              </button>
              <div className="flex-1 min-w-0 cursor-pointer" onClick={() => onSelect(i)}>
                <p className="text-sm font-medium text-text-primary truncate">{p.name}</p>
                <p className="text-xs text-text-secondary/60 truncate">
                  {p.stage} · {p.tags.length} 个标签
                </p>
              </div>
              <button
                className={`flex-shrink-0 p-1 rounded-lg transition-colors ${
                  profiles.length <= 1
                    ? 'text-gray-200 cursor-not-allowed'
                    : 'text-text-secondary/40 hover:text-red-400 hover:bg-red-50'
                }`}
                disabled={profiles.length <= 1}
                onClick={() => onDelete(i)}
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>

        {/* Add new identity */}
        {adding ? (
          <div className="flex items-center gap-2">
            <input
              className="input-field flex-1 text-sm"
              placeholder="输入新身份名称..."
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && newName.trim()) {
                  onAdd(newName.trim())
                  setNewName('')
                  setAdding(false)
                }
                if (e.key === 'Escape') setAdding(false)
              }}
              autoFocus
            />
            <button
              className="btn-primary !py-1.5 text-sm"
              onClick={() => {
                if (newName.trim()) {
                  onAdd(newName.trim())
                  setNewName('')
                  setAdding(false)
                }
              }}
            >
              确定
            </button>
            <button
              className="btn-ghost !py-1.5 text-sm"
              onClick={() => setAdding(false)}
            >
              取消
            </button>
          </div>
        ) : (
          <button
            className="w-full flex items-center justify-center gap-1.5 text-sm text-mint-600 hover:bg-mint-50 rounded-xl py-2.5 border border-dashed border-mint-200 transition-colors"
            onClick={() => setAdding(true)}
          >
            <Plus size={16} />
            新增身份
          </button>
        )}
      </div>
    </div>
  )
}
