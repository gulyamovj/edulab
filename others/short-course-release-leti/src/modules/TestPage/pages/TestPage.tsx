import React, { useState } from 'react'
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core'

import { arrayMove, SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable'

import { CSS } from '@dnd-kit/utilities'
import { restrictToVerticalAxis } from '@dnd-kit/modifiers'
import { DatePicker, MobileApplications } from '@/new_components'
import { DateRange } from 'react-day-picker'

type Item = { id: string; label: string }

function SortableItem({ item }: { item: Item }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: item.id })

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    padding: 12,
    border: '1px solid #ddd',
    borderRadius: 6,
    background: '#fff',
    marginBottom: 8,
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  }

  return (
    <div className='min-h-screen bg-[--background-page-3]'>
      <div className='container-1200 py-10'>
        <MobileApplications />
      </div>
    </div>
  )
}

export function TestPage() {
  const [items, setItems] = useState<Item[]>(
    Array.from({ length: 4 }).map((_, i) => ({
      id: `item-${i + 1}`,
      label: `Item ${i + 1}`,
    })),
  )

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 }, // небольшая защита от случайных перетаскиваний
    }),
  )

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (over && active.id !== over.id) {
      const oldIndex = items.findIndex((it) => it.id === active.id)
      const newIndex = items.findIndex((it) => it.id === over.id)
      setItems((prev) => arrayMove(prev, oldIndex, newIndex))
    }
  }

  return (
    <div className='flex items-center gap-80'>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        modifiers={[restrictToVerticalAxis]}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={items.map((i) => i.id)} strategy={verticalListSortingStrategy}>
          <div style={{ maxWidth: 480 }}>
            {items.map((item) => (
              <SortableItem key={item.id} item={item} />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <DatePicker
        setValue={(value?: DateRange) => {
          console.log('value', value)
        }}
      />
    </div>
  )
}
