import { useState } from 'react'
import { Plus } from 'lucide-react'
import TagPill from './TagPill'
import { store } from '../data/store'

interface TagManagerProps {
  tags: string[]
  onChange: (tags: string[]) => void
}

export default function TagManager({ tags, onChange }: TagManagerProps) {
  const [input, setInput] = useState('')

  const addTag = (name: string) => {
    const trimmed = name.trim()
    if (trimmed && !tags.includes(trimmed)) {
      onChange([...tags, trimmed])
      store.addTag(trimmed)
    }
    setInput('')
  }

  const removeTag = (name: string) => {
    onChange(tags.filter((t) => t !== name))
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <TagPill key={tag} name={tag} removable onRemove={() => removeTag(tag)} />
        ))}
      </div>
      <div className="flex gap-2">
        <input
          className="input-field text-sm flex-1"
          placeholder="添加标签..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') addTag(input)
          }}
        />
        <button
          className="btn-primary !py-2 !px-3"
          onClick={() => addTag(input)}
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  )
}
