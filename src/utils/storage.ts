import { CATEGORY_LIST } from '../interfaces/Todo'
import type { Todo } from '../interfaces/Todo'

const STORAGE_KEY = 'todo-app:todos'

// Eski kayıtlarda olmayan alanları tamamlar
function normalize(item: Partial<Todo>): Todo {
  const createdAt = item.createdAt ?? Date.now()
  return {
    id: item.id ?? crypto.randomUUID(),
    title: item.title ?? '',
    note: item.note ?? '',
    priority: item.priority ?? 'orta',
    category: item.category && CATEGORY_LIST.includes(item.category) ? item.category : 'genel',
    dueDate: item.dueDate ?? '',
    link: item.link ?? '',
    completed: item.completed ?? false,
    createdAt,
    order: typeof item.order === 'number' ? item.order : -createdAt,
  }
}

export function loadTodos(): Todo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.map((t) => normalize(t as Partial<Todo>)) : []
  } catch {
    return []
  }
}

export function saveTodos(todos: Todo[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  } catch {
    // Depolama dolu ya da kapalıysa uygulama çalışmaya devam eder
  }
}
