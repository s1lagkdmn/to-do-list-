import type { ReactNode } from 'react'
import { DndContext, MouseSensor, TouchSensor, closestCenter, useSensor, useSensors } from '@dnd-kit/core'
import type { DragEndEvent } from '@dnd-kit/core'
import { SortableContext, arrayMove, rectSortingStrategy, useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { Todo, TodoInput } from '../interfaces/Todo'
import StickyNote from './StickyNote'

interface BoardSectionProps {
  title: string
  todos: Todo[]
  newIds: Set<string>
  sortable: boolean
  emptyText?: string
  extra?: ReactNode // başlığın yanındaki ek butonlar
  collapsed?: boolean
  onReorder: (orderedIds: string[]) => void
  onToggle: (id: string, origin: DOMRect) => void
  onUpdate: (id: string, changes: TodoInput) => void
  onDelete: (id: string) => void
}

// Sürüklenebilir not
function SortableNote(props: {
  todo: Todo
  isNew: boolean
  disabled: boolean
  onToggle: BoardSectionProps['onToggle']
  onUpdate: BoardSectionProps['onUpdate']
  onDelete: BoardSectionProps['onDelete']
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: props.todo.id,
    disabled: props.disabled,
  })
  const { role: _role, tabIndex: _tabIndex, ...restAttributes } = attributes
  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 30 : undefined,
        cursor: props.disabled ? undefined : isDragging ? 'grabbing' : 'grab',
      }}
      className={isDragging ? 'scale-[1.03] drop-shadow-2xl' : ''}
      {...restAttributes}
      {...listeners}
    >
      <StickyNote
        todo={props.todo}
        isNew={props.isNew}
        onToggle={props.onToggle}
        onUpdate={props.onUpdate}
        onDelete={props.onDelete}
      />
    </div>
  )
}

export default function BoardSection({
  title,
  todos,
  newIds,
  sortable,
  emptyText,
  extra,
  collapsed,
  onReorder,
  onToggle,
  onUpdate,
  onDelete,
}: BoardSectionProps) {
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 220, tolerance: 6 } }),
  )

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return
    const ids = todos.map((t) => t.id)
    const from = ids.indexOf(String(active.id))
    const to = ids.indexOf(String(over.id))
    onReorder(arrayMove(ids, from, to))
  }

  return (
    <section className="space-y-6">
      <div className="flex items-center gap-3">
        <h2 className="tape -rotate-1 px-5 py-1 font-script text-3xl font-bold text-paper-ink">
          {title}
          <span className="ml-2 text-xl font-semibold opacity-60">{todos.length}</span>
        </h2>
        {extra}
      </div>

      {!collapsed &&
        (todos.length === 0 ? (
          emptyText && <p className="px-2 font-script text-2xl text-paper/80">{emptyText}</p>
        ) : (
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={todos.map((t) => t.id)} strategy={rectSortingStrategy}>
              <div className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {todos.map((todo) => (
                  <SortableNote
                    key={todo.id}
                    todo={todo}
                    isNew={newIds.has(todo.id)}
                    disabled={!sortable}
                    onToggle={onToggle}
                    onUpdate={onUpdate}
                    onDelete={onDelete}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        ))}
    </section>
  )
}
