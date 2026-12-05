import { useCallback, useMemo, useState } from 'react'
import type { CSSProperties } from 'react'
import confetti from 'canvas-confetti'
import BoardSection from '../components/BoardSection'
import CategoryFilter from '../components/CategoryFilter'
import { SearchIcon } from '../components/Icons'
import NoteForm from '../components/NoteForm'
import PushPin from '../components/PushPin'
import ThemePicker from '../components/ThemePicker'
import Toast from '../components/Toast'
import { useTheme } from '../hooks/useTheme'
import { useTodos } from '../hooks/useTodos'
import { CATEGORY_LIST, PRIORITY_LIST } from '../interfaces/Todo'
import type { Category, SectionKey, Todo } from '../interfaces/Todo'
import { TEXTS } from '../texts'
import { sectionOf, timeOfDay, todayString } from '../utils/dates'

const SECTION_ORDER: SectionKey[] = ['bugun', 'yarin', 'hafta', 'haftasonu', 'sonra', 'biten']

function cssVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || '#fff27a'
}

function randomItem<T>(list: T[]): T {
  return list[Math.floor(Math.random() * list.length)]
}

export default function HomePage() {
  const { todos, addTodo, updateTodo, toggleTodo, deleteTodo, clearCompleted, reorder } = useTodos()
  const { theme, setTheme } = useTheme()
  const [category, setCategory] = useState<Category | 'hepsi'>('hepsi')
  const [search, setSearch] = useState('')
  const [newNoteCategory, setNewNoteCategory] = useState<Category>('genel')
  const [newIds, setNewIds] = useState<Set<string>>(new Set())
  const [showDone, setShowDone] = useState(false)
  const [toast, setToast] = useState<{ message: string; id: number } | null>(null)
  const hideToast = useCallback(() => setToast(null), [])

  const today = todayString()

  // Listeleme: kategori ve arama filtresi, sonra bölümlere ayırma
  const query = search.trim().toLocaleLowerCase('tr')
  const filtered = todos.filter(
    (t) =>
      (category === 'hepsi' || t.category === category) &&
      (!query || t.title.toLocaleLowerCase('tr').includes(query) || t.note.toLocaleLowerCase('tr').includes(query)),
  )

  const sections = useMemo(() => {
    const groups: Record<SectionKey, Todo[]> = { bugun: [], yarin: [], hafta: [], haftasonu: [], sonra: [], biten: [] }
    for (const t of filtered) groups[sectionOf(t, today)].push(t)
    for (const key of SECTION_ORDER) groups[key].sort((a, b) => a.order - b.order)
    return groups
  }, [filtered, today])

  // Bugünün ilerlemesi (tarihi bugün ya da geçmiş olan notlar)
  const todayNotes = todos.filter((t) => t.dueDate && t.dueDate <= today)
  const todayDone = todayNotes.filter((t) => t.completed).length

  const categoryCounts = Object.fromEntries(
    CATEGORY_LIST.map((c) => [c, todos.filter((t) => t.category === c && !t.completed).length]),
  ) as Record<Category, number>

  const showToast = (message: string) => setToast({ message, id: Date.now() })

  const handleAdd = (input: Parameters<typeof addTodo>[0]) => {
    const id = addTodo(input)
    setNewIds((prev) => new Set(prev).add(id))
  }

  const handleToggle = (id: string, origin: DOMRect) => {
    const todo = todos.find((t) => t.id === id)
    if (!todo) return
    toggleTodo(id)
    if (todo.completed) return // geri alındıysa kutlama yok

    const x = (origin.left + origin.width / 2) / window.innerWidth
    const y = (origin.top + origin.height / 2) / window.innerHeight
    confetti({
      origin: { x, y },
      particleCount: 40,
      spread: 65,
      startVelocity: 22,
      scalar: 0.8,
      ticks: 120,
      colors: [cssVar(`--note-${todo.category}`), cssVar('--note-bulusma'), cssVar('--note-okul'), cssVar('--note-genel')],
      disableForReducedMotion: true,
    })

    const remainingToday = todos.filter((t) => t.id !== id && !t.completed && sectionOf(t, today) === 'bugun')
    if (sectionOf(todo, today) === 'bugun' && remainingToday.length === 0) {
      window.setTimeout(() => {
        confetti({
          particleCount: 140,
          spread: 100,
          origin: { y: 0.6 },
          colors: CATEGORY_LIST.map((c) => cssVar(`--note-${c}`)),
          disableForReducedMotion: true,
        })
      }, 250)
      showToast(TEXTS.allDoneToday)
    } else {
      showToast(randomItem(TEXTS.doneMessages))
    }
  }

  const sectionProps = {
    newIds,
    sortable: !query,
    onReorder: reorder,
    onToggle: handleToggle,
    onUpdate: updateTodo,
    onDelete: deleteTodo,
  }

  const activeCount = SECTION_ORDER.filter((k) => k !== 'biten').reduce((n, k) => n + sections[k].length, 0)
  const nothingAtAll = todos.length === 0
  const nothingFound = !nothingAtAll && activeCount === 0 && sections.biten.length === 0

  return (
    <div className="board board-frame min-h-screen border-8! sm:border-[14px]!">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-10">
        {/* Başlık: panoya bantla yapıştırılmış kağıt */}
        <header className="mb-10 flex flex-wrap items-start justify-between gap-6">
          <div className="paper relative -rotate-1 px-6 pt-5 pb-4">
            <span className="tape absolute -top-3 left-1/2 h-6 w-28 -translate-x-1/2 rotate-2" />
            <h1 className="font-script text-5xl leading-none font-bold">{TEXTS.appName}</h1>
            <p className="mt-2 text-lg opacity-80">{TEXTS.greeting[timeOfDay()]}</p>
            {todayNotes.length > 0 && (
              <div className="mt-2">
                <p className="text-base opacity-70">{TEXTS.progress(todayDone, todayNotes.length)}</p>
                <svg viewBox="0 0 200 8" className="mt-1 h-2 w-48" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 4 Q 100 2, 198 5" stroke="currentColor" strokeOpacity="0.15" strokeWidth="5" strokeLinecap="round" fill="none" />
                  <path
                    d="M2 4 Q 100 2, 198 5"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                    pathLength={100}
                    strokeDasharray={`${(todayDone / todayNotes.length) * 100} 100`}
                    style={{ transition: 'stroke-dasharray .4s ease' }}
                  />
                </svg>
              </div>
            )}
          </div>
          <ThemePicker theme={theme} onChange={setTheme} />
        </header>

        {/* Yeni not ve küçük açıklama notu */}
        <div className="mb-10 flex flex-col gap-8 lg:flex-row lg:items-start">
          <div
            className="note-paper w-full max-w-xl px-6 pt-8 pb-5 transition-colors"
            style={{ background: `var(--note-${newNoteCategory})`, '--r': '-0.6deg' } as CSSProperties}
          >
            <span className="tape absolute -top-3 left-8 h-6 w-24 -rotate-3" />
            <span className="tape absolute -top-3 right-8 h-6 w-24 rotate-3" />
            <NoteForm
              key={category}
              submitLabel={TEXTS.buttons.add}
              defaultCategory={category === 'hepsi' ? 'genel' : category}
              onSubmit={handleAdd}
              onCategoryChange={setNewNoteCategory}
            />
          </div>

          <aside className="paper relative hidden w-60 rotate-2 px-4 pt-6 pb-4 lg:block">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2">
              <PushPin priority="orta" />
            </span>
            <p className="mb-2 text-base">{TEXTS.priority.title}</p>
            <ul className="space-y-1">
              {PRIORITY_LIST.map((p) => (
                <li key={p} className="flex items-center gap-2 text-base">
                  <PushPin priority={p} size={22} />
                  {TEXTS.priority[p]}
                </li>
              ))}
            </ul>
            <p className="mt-3 border-t border-dashed border-current/20 pt-2 text-sm opacity-70">{TEXTS.dragHint}</p>
          </aside>
        </div>

        {/* Kategori etiketleri ve arama */}
        <div className="mb-10 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <CategoryFilter value={category} onChange={setCategory} counts={categoryCounts} />
          <label className="paper flex shrink-0 rotate-1 items-center gap-2 px-3 py-1.5 lg:w-64">
            <SearchIcon size={18} className="opacity-60" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={TEXTS.searchPlaceholder}
              aria-label={TEXTS.searchPlaceholder}
              className="w-full bg-transparent text-lg placeholder:opacity-50 focus:outline-none"
            />
          </label>
        </div>

        {nothingAtAll || nothingFound ? (
          <div className="paper mx-auto mt-16 max-w-sm rotate-1 px-6 py-8 text-center font-script text-3xl font-bold">
            {nothingAtAll ? TEXTS.emptyBoard : query ? TEXTS.emptySearch : TEXTS.emptyCategory(TEXTS.categories[category as Category])}
          </div>
        ) : (
          <div className="space-y-14">
            <BoardSection title={TEXTS.sections.bugun} todos={sections.bugun} emptyText={TEXTS.emptySection} {...sectionProps} />
            {(['yarin', 'hafta', 'haftasonu', 'sonra'] as const).map(
              (key) =>
                sections[key].length > 0 && (
                  <BoardSection key={key} title={TEXTS.sections[key]} todos={sections[key]} {...sectionProps} />
                ),
            )}
            {sections.biten.length > 0 && (
              <BoardSection
                title={TEXTS.sections.biten}
                todos={sections.biten}
                collapsed={!showDone}
                extra={
                  <div className="flex gap-2">
                    <button onClick={() => setShowDone((s) => !s)} className="paper rotate-1 px-3 py-0.5 text-base whitespace-nowrap">
                      {showDone ? TEXTS.buttons.hideDone : TEXTS.buttons.showDone}
                    </button>
                    <button onClick={clearCompleted} className="paper -rotate-1 px-3 py-0.5 text-base whitespace-nowrap">
                      {TEXTS.buttons.clearDone}
                    </button>
                  </div>
                }
                {...sectionProps}
              />
            )}
          </div>
        )}
      </div>

      {toast && <Toast message={toast.message} id={toast.id} onDone={hideToast} />}
    </div>
  )
}
