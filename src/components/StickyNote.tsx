import { useState } from 'react'
import type { CSSProperties, MouseEvent } from 'react'
import type { Todo, TodoInput } from '../interfaces/Todo'
import { TEXTS } from '../texts'
import { formatDue, isOverdue } from '../utils/dates'
import { CategoryIcon, CheckIcon, ClockIcon, CloseIcon, LinkIcon, PencilIcon } from './Icons'
import NoteForm from './NoteForm'
import PushPin from './PushPin'

interface StickyNoteProps {
  todo: Todo
  isNew?: boolean
  onToggle: (id: string, origin: DOMRect) => void
  onUpdate: (id: string, changes: TodoInput) => void
  onDelete: (id: string) => void
}

// Her not panoya biraz farklı açıyla asılmış gibi dursun (id'den hesaplanır, hep aynı kalır)
function tiltFor(id: string) {
  let h = 0
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) | 0
  return ((Math.abs(h) % 9) - 4) * 0.55
}

function safeLink(link: string) {
  if (!link) return ''
  const url = /^https?:\/\//i.test(link) ? link : `https://${link}`
  try {
    return new URL(url).protocol.startsWith('http') ? url : ''
  } catch {
    return ''
  }
}

export default function StickyNote({ todo, isNew, onToggle, onUpdate, onDelete }: StickyNoteProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const [animateStrike, setAnimateStrike] = useState(false)

  const overdue = isOverdue(todo)
  const link = safeLink(todo.link)
  const style = {
    background: `var(--note-${todo.category})`,
    '--r': `${isEditing ? 0 : tiltFor(todo.id)}deg`,
  } as CSSProperties

  const handleDelete = () => {
    setLeaving(true)
    window.setTimeout(() => onDelete(todo.id), 420)
  }

  const handleToggle = (e: MouseEvent<HTMLButtonElement>) => {
    setAnimateStrike(!todo.completed)
    onToggle(todo.id, e.currentTarget.getBoundingClientRect())
  }

  if (isEditing) {
    return (
      <article className="note-paper px-5 pt-7 pb-5" style={style}>
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <PushPin priority={todo.priority} />
        </div>
        <NoteForm
          initialValues={{
            title: todo.title,
            note: todo.note,
            priority: todo.priority,
            category: todo.category,
            dueDate: todo.dueDate,
            link: todo.link,
          }}
          submitLabel={TEXTS.buttons.save}
          onSubmit={(input) => {
            onUpdate(todo.id, input)
            setIsEditing(false)
          }}
          onCancel={() => setIsEditing(false)}
        />
      </article>
    )
  }

  return (
    <article
      className={`note-paper group flex min-h-36 flex-col sm:aspect-square sm:min-h-0 px-5 pt-7 pb-4 ${leaving ? 'falling' : ''} ${
        isNew ? 'pinned-in' : ''
      } ${todo.completed ? 'opacity-75' : ''}`}
      style={style}
    >
      <div className="absolute -top-3 left-1/2 -translate-x-1/2" title={TEXTS.priority[todo.priority]}>
        <PushPin priority={todo.priority} />
      </div>

      {/* Düzenle / sök */}
      {!confirmDelete && (
        <div className="note-actions absolute top-1.5 right-1.5 flex gap-0.5 opacity-0 transition group-hover:opacity-100 focus-within:opacity-100">
          <button
            onClick={() => setIsEditing(true)}
            aria-label={TEXTS.buttons.edit}
            title={TEXTS.buttons.edit}
            className="rounded-full p-1.5 text-ink-soft hover:bg-black/5 hover:text-ink"
          >
            <PencilIcon size={17} />
          </button>
          <button
            onClick={() => setConfirmDelete(true)}
            aria-label={TEXTS.buttons.delete}
            title={TEXTS.buttons.delete}
            className="rounded-full p-1.5 text-ink-soft hover:bg-black/5 hover:text-ink"
          >
            <CloseIcon size={17} />
          </button>
        </div>
      )}

      <div className="flex items-start gap-3">
        {/* El çizimi kutucuk */}
        <button
          role="checkbox"
          aria-checked={todo.completed}
          aria-label={todo.title}
          onClick={handleToggle}
          className="relative mt-1 h-6 w-6 shrink-0 text-ink"
        >
          <svg viewBox="0 0 24 24" className="absolute inset-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M3.5 4.2c5.6-.6 11.3-.6 17 .1.4 5.2.3 10.4-.2 15.6-5.5.5-11.1.5-16.6 0-.5-5.2-.6-10.4-.2-15.7Z" opacity="0.7" />
          </svg>
          {todo.completed && <CheckIcon size={26} className="absolute -top-1.5 left-0.5" strokeWidth={2.4} />}
        </button>

        <div className="min-w-0 flex-1 pr-10">
          <h3 className="relative inline text-[1.35rem] leading-snug break-words text-ink">
            {todo.title}
            {todo.completed && (
              <svg
                className="pointer-events-none absolute top-1/2 left-0 h-3 w-full -translate-y-1/2 overflow-visible"
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M1 6 C 20 3, 35 8, 52 5 S 82 3, 99 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  className={animateStrike ? 'strike-path' : ''}
                />
              </svg>
            )}
          </h3>
          {todo.note && <p className="mt-1 text-[1.05rem] leading-snug break-words whitespace-pre-line text-ink-soft">{todo.note}</p>}
        </div>
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-4 text-[0.95rem] text-ink-soft">
        <span className="flex items-center gap-1">
          <CategoryIcon category={todo.category} size={17} />
          {TEXTS.categories[todo.category]}
        </span>
        {todo.dueDate && (
          <span className={`flex items-center gap-1 ${overdue ? 'font-bold text-red-700' : ''}`}>
            <ClockIcon size={16} />
            {overdue ? `${TEXTS.overdue} · ` : ''}
            {formatDue(todo.dueDate)}
          </span>
        )}
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-ink underline decoration-dashed underline-offset-2">
            <LinkIcon size={16} />
            {TEXTS.buttons.openLink}
          </a>
        )}
      </div>

      {confirmDelete && (
        <div className="mt-3 border-t-2 border-dashed border-ink/20 pt-3">
          <p className="text-lg text-ink">{TEXTS.deleteQuestion}</p>
          <div className="mt-2 flex justify-end gap-2">
            <button onClick={() => setConfirmDelete(false)} className="rounded-sm px-3 py-0.5 text-ink-soft hover:text-ink">
              {TEXTS.buttons.cancel}
            </button>
            <button onClick={handleDelete} className="rounded-sm bg-red-700 px-3 py-0.5 text-white shadow hover:-rotate-1">
              {TEXTS.buttons.confirmDelete}
            </button>
          </div>
        </div>
      )}
    </article>
  )
}
