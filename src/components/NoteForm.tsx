import { useState } from 'react'
import type { FormEvent } from 'react'
import { CATEGORY_LIST, PRIORITY_LIST } from '../interfaces/Todo'
import type { Category, TodoInput } from '../interfaces/Todo'
import { TEXTS } from '../texts'
import { addDays, nextSaturday, todayString } from '../utils/dates'
import { CategoryIcon, ClockIcon } from './Icons'
import PushPin from './PushPin'

interface NoteFormProps {
  initialValues?: TodoInput
  defaultCategory?: Category
  submitLabel: string
  onSubmit: (input: TodoInput) => void
  onCancel?: () => void
  onCategoryChange?: (category: Category) => void
}

const EMPTY: TodoInput = { title: '', note: '', priority: 'orta', category: 'genel', dueDate: '', link: '' }

// Yeni notlar bugüne düşer, istek listesi ise tarihsiz (Sonra)
function defaultDate(category: Category) {
  return category === 'istek' ? '' : todayString()
}

type DateChoice = 'bugun' | 'yarin' | 'haftasonu' | 'sonra' | 'gun'

function choiceFor(date: string): DateChoice {
  const today = todayString()
  if (!date) return 'sonra'
  if (date === today) return 'bugun'
  if (date === addDays(today, 1)) return 'yarin'
  if (date === nextSaturday(today)) return 'haftasonu'
  return 'gun'
}

// Yeni not asmak ve notu düzenlemek için ortak form
export default function NoteForm({
  initialValues,
  defaultCategory = 'genel',
  submitLabel,
  onSubmit,
  onCancel,
  onCategoryChange,
}: NoteFormProps) {
  const start = initialValues ?? { ...EMPTY, category: defaultCategory, dueDate: defaultDate(defaultCategory) }
  const [values, setValues] = useState<TodoInput>(start)
  const [showDetails, setShowDetails] = useState(Boolean(start.note || start.link || onCancel))
  const [pickDay, setPickDay] = useState(choiceFor(start.dueDate) === 'gun')

  const chooseDate = (choice: DateChoice) => {
    const today = todayString()
    setPickDay(choice === 'gun')
    if (choice === 'bugun') set('dueDate', today)
    if (choice === 'yarin') set('dueDate', addDays(today, 1))
    if (choice === 'haftasonu') set('dueDate', nextSaturday(today))
    if (choice === 'sonra') set('dueDate', '')
    if (choice === 'gun' && !values.dueDate) set('dueDate', addDays(today, 2))
  }
  const activeChoice: DateChoice = pickDay ? 'gun' : choiceFor(values.dueDate)

  const set = <K extends keyof TodoInput>(key: K, value: TodoInput[K]) => {
    setValues((v) => {
      const next = { ...v, [key]: value }
      // İstek listesine geçince bugün yerine Sonra seçilsin
      if (key === 'category' && value === 'istek' && v.dueDate === todayString() && !onCancel) next.dueDate = ''
      return next
    })
    if (key === 'category') onCategoryChange?.(value as Category)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const title = values.title.trim()
    if (!title) return
    onSubmit({
      ...values,
      title,
      note: values.note.trim(),
      link: values.category === 'istek' ? values.link.trim() : '',
    })
    if (!onCancel) {
      setValues({ ...EMPTY, category: values.category, dueDate: defaultDate(values.category) })
      setShowDetails(false)
      setPickDay(false)
    }
  }

  const field =
    'w-full rounded-sm bg-white/45 px-2 py-1.5 text-ink placeholder:text-ink-soft/70 focus:bg-white/70 focus:outline-2 focus:outline-ink/30'

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        type="text"
        value={values.title}
        onChange={(e) => set('title', e.target.value)}
        placeholder={TEXTS.placeholders[values.category]}
        aria-label="Not başlığı"
        autoFocus={Boolean(onCancel)}
        className="w-full border-b-2 border-dashed border-ink/25 bg-transparent pb-1 text-2xl text-ink placeholder:text-ink-soft/60 focus:border-ink/50 focus:outline-none"
      />

      {/* Kategori seçimi */}
      <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Kategori">
        {CATEGORY_LIST.map((c) => {
          const active = values.category === c
          return (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => set('category', c)}
              style={{ background: `var(--note-${c})` }}
              className={`flex items-center gap-1 rounded-sm border-2 px-2 py-0.5 text-sm text-ink shadow-sm transition ${
                active ? 'border-ink/70 -rotate-1' : 'border-transparent opacity-80 hover:opacity-100'
              }`}
            >
              <CategoryIcon category={c} size={16} />
              {TEXTS.categories[c]}
            </button>
          )
        })}
      </div>

      {/* Ne zaman? Hızlı seçim ya da istenen gün */}
      <div className="flex flex-wrap items-center gap-1.5" role="radiogroup" aria-label={TEXTS.dateLabel}>
        <ClockIcon size={18} className="mr-0.5 text-ink-soft" />
        {(Object.keys(TEXTS.dateChoices) as DateChoice[]).map((c) => (
          <button
            key={c}
            type="button"
            role="radio"
            aria-checked={activeChoice === c}
            onClick={() => chooseDate(c)}
            className={`rounded-full border-2 px-2.5 py-0.5 text-sm text-ink transition ${
              activeChoice === c ? 'border-ink/70 bg-white/60' : 'border-ink/15 hover:border-ink/40'
            }`}
          >
            {TEXTS.dateChoices[c]}
          </button>
        ))}
        {activeChoice === 'gun' && (
          <input
            type="date"
            value={values.dueDate}
            min={todayString()}
            onChange={(e) => set('dueDate', e.target.value)}
            aria-label={TEXTS.dateChoices.gun}
            className="rounded-sm bg-white/50 px-2 py-0.5 text-sm text-ink focus:outline-2 focus:outline-ink/30"
          />
        )}
      </div>

      {!showDetails && (
        <button type="button" onClick={() => setShowDetails(true)} className="text-base text-ink-soft hover:text-ink hover:underline">
          {TEXTS.buttons.moreDetails}
        </button>
      )}

      {showDetails && (
        <div className="space-y-3">
          <textarea
            value={values.note}
            onChange={(e) => set('note', e.target.value)}
            placeholder={TEXTS.notePlaceholder}
            aria-label="Not"
            rows={2}
            className={`${field} lined resize-none py-0`}
          />
          {values.category === 'istek' && (
            <input
              type="text"
              inputMode="url"
              value={values.link}
              onChange={(e) => set('link', e.target.value)}
              placeholder={TEXTS.linkPlaceholder}
              aria-label="Ürün linki"
              className={field}
            />
          )}
          <div className="flex flex-wrap items-end gap-4">
            <fieldset>
              <legend className="mb-1 text-sm text-ink-soft">{TEXTS.priority.title}</legend>
              <div className="flex gap-1">
                {PRIORITY_LIST.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => set('priority', p)}
                    aria-pressed={values.priority === p}
                    title={TEXTS.priority[p]}
                    className={`flex flex-col items-center rounded-sm px-1.5 pt-0.5 text-xs text-ink transition ${
                      values.priority === p ? 'bg-white/60 shadow-sm' : 'opacity-55 hover:opacity-100'
                    }`}
                  >
                    <PushPin priority={p} size={24} />
                    {TEXTS.priority[p]}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
        </div>
      )}

      <div className="flex items-center justify-end gap-2">
        {onCancel && (
          <button type="button" onClick={onCancel} className="rounded-sm px-3 py-1 text-lg text-ink-soft hover:text-ink">
            {TEXTS.buttons.cancel}
          </button>
        )}
        <button
          type="submit"
          disabled={!values.title.trim()}
          className="rounded-sm bg-accent px-4 py-1 text-lg text-on-accent shadow transition hover:-rotate-1 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:rotate-0"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  )
}
