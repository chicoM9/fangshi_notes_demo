import type { Note } from '../types'
import NoteListItem from './NoteListItem'
import EmptyState from './EmptyState'
import { FolderOpen } from 'lucide-react'

interface NoteListProps {
  notes: Note[]
  emptyMessage?: string
}

export default function NoteList({ notes, emptyMessage = '暂无笔记' }: NoteListProps) {
  if (notes.length === 0) {
    return (
      <EmptyState
        icon={<FolderOpen size={52} strokeWidth={1.25} />}
        title="我准备好了~"
        titleClassName="text-[#8DBB8A]"
        iconClassName="text-[#8DBB8A]"
      />
    )
  }

  return (
    <div className="grid grid-cols-4 gap-5">
      {notes.map((note) => (
        <NoteListItem key={note.id} note={note} />
      ))}
    </div>
  )
}
