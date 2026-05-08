import type { Folder, Note, Tag, Question, QuestionBank } from '../types'
import { mockQuestions } from './mockData'

const STORAGE_KEYS = {
  user: 'fangshi_user',
  folders: 'fangshi_folders',
  notes: 'fangshi_notes',
  tags: 'fangshi_tags',
  onboardingDone: 'fangshi_onboarding_done',
  questions: 'fangshi_questions',
  questionBank: 'fangshi_question_bank',
}

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (raw) return JSON.parse(raw)
  } catch {
    // localStorage not available
  }
  return fallback
}

function save<T>(key: string, data: T) {
  localStorage.setItem(key, JSON.stringify(data))
}

// ---------- mock defaults ----------
import { mockUser, mockFolders, mockNotes, mockTags } from './mockData'

type MockUser = {
  id: string
  name: string
  avatar: string
  tags: string[]
  stage: string
  scenario?: string
  goals?: string[]
  contentTypes?: string[]
  studyPreference?: string
}

let _user: MockUser = load(STORAGE_KEYS.user, { ...mockUser })
let _folders: Folder[] = load(STORAGE_KEYS.folders, [...mockFolders])
let _notes: Note[] = load(STORAGE_KEYS.notes, [...mockNotes])
let _tags: Tag[] = load(STORAGE_KEYS.tags, [...mockTags])
let _onboardingDone: boolean = load(STORAGE_KEYS.onboardingDone, false)
let _questions: Question[] = load(STORAGE_KEYS.questions, [...mockQuestions])
let _questionBank: QuestionBank[] = load(STORAGE_KEYS.questionBank, [])

let listeners: (() => void)[] = []

function notify() {
  listeners.forEach((fn) => fn())
}

export function subscribe(fn: () => void) {
  listeners.push(fn)
  return () => {
    listeners = listeners.filter((f) => f !== fn)
  }
}

export const store = {
  // ---- User ----
  getUser: (): MockUser => _user,
  updateUser: (u: Partial<MockUser>) => {
    _user = { ..._user, ...u }
    save(STORAGE_KEYS.user, _user)
    notify()
  },
  isOnboardingDone: () => _onboardingDone,
  setOnboardingDone: () => {
    _onboardingDone = true
    save(STORAGE_KEYS.onboardingDone, true)
    notify()
  },

  // ---- Folders ----
  getFolders: () => _folders,
  addFolder: (name: string): Folder => {
    const f: Folder = {
      id: 'folder-' + Date.now(),
      name,
      noteCount: 0,
      updatedAt: new Date().toISOString(),
    }
    _folders = [..._folders, f]
    save(STORAGE_KEYS.folders, _folders)
    notify()
    return f
  },

  // ---- Notes ----
  getNotes: () => _notes,
  getNotesByFolder: (folderId: string) => _notes.filter((n) => n.folderId === folderId),
  getNote: (id: string) => _notes.find((n) => n.id === id),
  addNote: (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>): Note => {
    const n: Note = {
      ...note,
      id: 'note-' + Date.now(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    _notes = [..._notes, n]
    const folder = _folders.find((f) => f.id === n.folderId)
    if (folder) {
      folder.noteCount++
      folder.updatedAt = n.updatedAt
      save(STORAGE_KEYS.folders, _folders)
    }
    save(STORAGE_KEYS.notes, _notes)
    _tags = buildTags()
    notify()
    return n
  },
  updateNote: (id: string, data: Partial<Note>) => {
    _notes = _notes.map((n) =>
      n.id === id ? { ...n, ...data, updatedAt: new Date().toISOString() } : n
    )
    save(STORAGE_KEYS.notes, _notes)
    _tags = buildTags()
    notify()
  },

  // ---- Tags ----
  getTags: () => _tags,
  addTag: (name: string): Tag => {
    const existing = _tags.find((t) => t.name === name)
    if (existing) {
      existing.count++
      _tags = [..._tags]
    } else {
      _tags = [..._tags, { id: 'tag-' + Date.now(), name, count: 1 }]
    }
    save(STORAGE_KEYS.tags, _tags)
    notify()
    return _tags.find((t) => t.name === name)!
  },

  // ---- Search ----
  searchNotes: (query: string, tagFilter?: string): Note[] => {
    const q = query.toLowerCase()
    return _notes.filter((n) => {
      const matchQuery =
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q)
      const matchTag = !tagFilter || n.tags.includes(tagFilter)
      return matchQuery && matchTag
    })
  },

  // ---- Auth ----
  login: (email: string): boolean => {
    if (email.trim()) {
      _user = { ...mockUser, name: email.split('@')[0] || 'Demo用户' }
      save(STORAGE_KEYS.user, _user)
      notify()
      return true
    }
    return false
  },

  register: (email: string): boolean => {
    if (email.trim()) {
      _user = { ...mockUser, name: email.split('@')[0] || '新用户' }
      _onboardingDone = false
      save(STORAGE_KEYS.user, _user)
      save(STORAGE_KEYS.onboardingDone, false)
      notify()
      return true
    }
    return false
  },

  resetData: () => {
    _user = { ...mockUser }
    _folders = [...mockFolders]
    _notes = [...mockNotes]
    _tags = [...mockTags]
    _onboardingDone = false
    _questions = [...mockQuestions]
    _questionBank = []
    Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k))
    notify()
  },

  // ---- Questions ----
  getQuestions: () => _questions,
  getQuestion: (id: string) => _questions.find((q) => q.id === id),
  getQuestionsByTags: (tags: string[]): Question[] => {
    if (tags.length === 0) return _questions
    return _questions.filter((q) => q.tags.some((t) => tags.includes(t)))
  },
  searchQuestions: (query: string, tagFilter?: string): Question[] => {
    const q = query.toLowerCase()
    return _questions.filter((question) => {
      const matchQuery =
        !q ||
        question.title.toLowerCase().includes(q) ||
        question.stem.toLowerCase().includes(q) ||
        question.tags.some((t) => t.toLowerCase().includes(q))
      const matchTag = !tagFilter || question.tags.includes(tagFilter)
      return matchQuery && matchTag
    })
  },
  addQuestion: (q: Question) => {
    _questions = [..._questions, q]
    save(STORAGE_KEYS.questions, _questions)
    notify()
  },

  // ---- Question Bank ----
  getQuestionBank: () => _questionBank,
  addQuestionToBank: (questionId: string) => {
    const exists = _questionBank.find((qb) => qb.questionId === questionId)
    if (!exists) {
      _questionBank = [..._questionBank, { questionId, addedAt: new Date().toISOString() }]
      save(STORAGE_KEYS.questionBank, _questionBank)
      notify()
    }
  },
  isQuestionInBank: (questionId: string) =>
    _questionBank.some((qb) => qb.questionId === questionId),
}

function buildTags(): Tag[] {
  const map = new Map<string, number>()
  _notes.forEach((n) => {
    n.tags.forEach((t) => {
      map.set(t, (map.get(t) || 0) + 1)
    })
  })
  return Array.from(map.entries()).map(([name, count]) => ({
    id: 'tag-' + name,
    name,
    count,
  }))
}
