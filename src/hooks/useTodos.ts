import { useEffect, useState } from 'react'
import type { Todo, TodoInput } from '../interfaces/Todo'
import { loadTodos, saveTodos } from '../utils/storage'

// Ekle, listele, güncelle, sil işlemlerinin hepsi burada
export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(() => loadTodos())

  // Her değişiklikte LocalStorage'a kaydet
  useEffect(() => {
    saveTodos(todos)
  }, [todos])

  // Ekle: yeni not en öne gelir
  const addTodo = (input: TodoInput): string => {
    const id = crypto.randomUUID()
    setTodos((prev) => {
      const minOrder = prev.reduce((min, t) => Math.min(min, t.order), 0)
      const newTodo: Todo = {
        ...input,
        id,
        completed: false,
        createdAt: Date.now(),
        order: minOrder - 1,
      }
      return [newTodo, ...prev]
    })
    return id
  }

  // Güncelle
  const updateTodo = (id: string, changes: Partial<Todo>) => {
    setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, ...changes } : todo)))
  }

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)),
    )
  }

  // Sil
  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed))
  }

  // Sürükle bırak: verilen sıradaki notların sırasını yeniden yazar
  const reorder = (orderedIds: string[]) => {
    setTodos((prev) => {
      const current = orderedIds
        .map((id) => prev.find((t) => t.id === id)?.order)
        .filter((o): o is number => o !== undefined)
        .sort((a, b) => a - b)
      const newOrder = new Map(orderedIds.map((id, i) => [id, current[i]]))
      return prev.map((t) => (newOrder.has(t.id) ? { ...t, order: newOrder.get(t.id)! } : t))
    })
  }

  return { todos, addTodo, updateTodo, toggleTodo, deleteTodo, clearCompleted, reorder }
}
