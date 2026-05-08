export type User = {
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

export type Folder = {
  id: string
  name: string
  noteCount: number
  updatedAt: string
}

export type Note = {
  id: string
  folderId: string
  title: string
  summary: string
  content: string
  tags: string[]
  updatedAt: string
  createdAt: string
  isParsed: boolean
}

export type Tag = {
  id: string
  name: string
  count: number
}

export type Question = {
  id: string
  title: string
  stem: string
  tags: string[]
  difficulty: '基础' | '中等' | '提高'
  source: string
  answer?: string
  analysis: string
  createdAt: string
  type?: '单选题' | '填空题' | '简答题'
}

export type QuestionBank = {
  questionId: string
  addedAt: string
}

export type UserProfile = {
  id: string
  name: string
  stage: string
  description: string
  tags: string[]
  focus: string
  stats: {
    mastery: number
    activity: number
    reviewCount: number
  }
  studyPreference: string
}

export type UserInsightMetric = {
  id: string
  name: string
  value: number
  maxValue: number
  color: string
}

export type UserWeaknessItem = {
  id: string
  name: string
  level: number
  category: string
  description: string
}

export type AiUsageHabit = {
  id: string
  name: string
  usage: number
  description: string
}

export type UserInsight = {
  weaknessItems: UserWeaknessItem[]
  metrics: UserInsightMetric[]
  aiHabits: AiUsageHabit[]
  recommendations: string[]
}
