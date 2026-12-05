import { CATEGORY_LIST } from '../interfaces/Todo'
import type { Category } from '../interfaces/Todo'
import { TEXTS } from '../texts'
import { CategoryIcon } from './Icons'

interface CategoryFilterProps {
  value: Category | 'hepsi'
  onChange: (value: Category | 'hepsi') => void
  counts: Record<Category, number>
}

// Panonun kenarına iliştirilmiş küçük etiketler gibi
export default function CategoryFilter({ value, onChange, counts }: CategoryFilterProps) {
  const tag = (active: boolean) =>
    `paper flex shrink-0 items-center gap-1.5 px-3 py-1 text-base whitespace-nowrap transition ${
      active ? '-translate-y-1 -rotate-2 ring-2 ring-paper-ink/60' : 'opacity-85 hover:-translate-y-0.5 hover:opacity-100'
    }`

  return (
    <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pt-2 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
      <button onClick={() => onChange('hepsi')} className={tag(value === 'hepsi')}>
        {TEXTS.allCategories}
      </button>
      {CATEGORY_LIST.map((c) => (
        <button
          key={c}
          onClick={() => onChange(c)}
          className={tag(value === c)}
          style={{ borderLeft: `6px solid var(--note-${c})` }}
        >
          <CategoryIcon category={c} size={17} />
          {TEXTS.categories[c]}
          {counts[c] > 0 && <span className="opacity-55">{counts[c]}</span>}
        </button>
      ))}
    </div>
  )
}
