import type { SectionKey, Todo } from '../interfaces/Todo'
import { TEXTS } from '../texts'

// Tarihleri YYYY-MM-DD biçiminde, yerel saate göre karşılaştırıyoruz
export function toDateString(d: Date): string {
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${mm}-${dd}`
}

export function todayString(): string {
  return toDateString(new Date())
}

export function addDays(date: string, days: number): string {
  const [y, m, d] = date.split('-').map(Number)
  return toDateString(new Date(y, m - 1, d + days))
}

function dayOfWeek(date: string): number {
  const [y, m, d] = date.split('-').map(Number)
  return new Date(y, m - 1, d).getDay() // 0 pazar, 6 cumartesi
}

// Yaklaşan hafta sonunun cumartesisi (bugün cumartesiyse bir sonraki)
export function nextSaturday(today = todayString()): string {
  const diff = (6 - dayOfWeek(today) + 7) % 7 || 7
  return addDays(today, diff)
}

// Bir not hangi bölümde duracak?
export function sectionOf(todo: Todo, today = todayString()): SectionKey {
  if (todo.completed) return 'biten'
  if (!todo.dueDate) return 'sonra'
  if (todo.dueDate <= today) return 'bugun' // gecikenler de bugün bölümünde
  if (todo.dueDate === addDays(today, 1)) return 'yarin'
  const saturday = nextSaturday(today)
  if (todo.dueDate < saturday) return 'hafta'
  if (todo.dueDate <= addDays(saturday, 1)) return 'haftasonu'
  return 'sonra'
}

export function isOverdue(todo: Todo, today = todayString()): boolean {
  return !todo.completed && todo.dueDate !== '' && todo.dueDate < today
}

export function formatDue(date: string, today = todayString()): string {
  if (date === today) return TEXTS.today
  if (date === addDays(today, 1)) return TEXTS.tomorrow
  const [y, m, d] = date.split('-').map(Number)
  const dt = new Date(y, m - 1, d)
  const soon = date > today && date <= addDays(today, 6)
  return dt.toLocaleDateString('tr-TR', soon ? { weekday: 'long' } : { day: 'numeric', month: 'long' })
}

export function timeOfDay(): keyof typeof TEXTS.greeting {
  const h = new Date().getHours()
  if (h >= 5 && h < 12) return 'sabah'
  if (h >= 12 && h < 18) return 'ogle'
  if (h >= 18 && h < 23) return 'aksam'
  return 'gece'
}
