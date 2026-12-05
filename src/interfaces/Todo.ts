export type Priority = 'dusuk' | 'orta' | 'yuksek'

export type Category =
  | 'genel'
  | 'spor'
  | 'okul'
  | 'bulusma'
  | 'ev'
  | 'alinacaklar'
  | 'istek'

export type SectionKey = 'bugun' | 'yarin' | 'hafta' | 'haftasonu' | 'sonra' | 'biten'

export interface Todo {
  id: string
  title: string
  note: string
  priority: Priority
  category: Category
  dueDate: string // YYYY-MM-DD, boş olabilir
  link: string // İstek listesi için ürün linki, boş olabilir
  completed: boolean
  createdAt: number
  order: number // Sürükle bırak sırası (küçük olan önde)
}

// Formdan gelen alanlar
export interface TodoInput {
  title: string
  note: string
  priority: Priority
  category: Category
  dueDate: string
  link: string
}

export const CATEGORY_LIST: Category[] = ['genel', 'spor', 'okul', 'bulusma', 'ev', 'alinacaklar', 'istek']

export const PRIORITY_LIST: Priority[] = ['yuksek', 'orta', 'dusuk']
