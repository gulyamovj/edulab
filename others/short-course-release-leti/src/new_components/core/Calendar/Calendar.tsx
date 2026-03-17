import * as React from 'react'
import { DayPicker } from 'react-day-picker'

import { cn } from '@/utils'
import { Button } from '@/components'
import { CalendarDayButton } from './components'
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'

export function Calendar({
  className,
  classNames,
  bordered = false,
  showOutsideDays = true,
  captionLayout = 'label',
  buttonVariant = 'ghost-neutral',
  formatters,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>['variant']
  bordered?: boolean
}) {
  // const defaultClassNames = getDefaultClassNames()

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      weekStartsOn={props.weekStartsOn ?? 1}
      // className={cn(
      //   'bg-background group/calendar p-3 [--cell-size:--spacing(8)] [[data-slot=card-content]_&]:bg-transparent [[data-slot=popover-content]_&]:bg-transparent',
      //   String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
      //   String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
      //   className,
      // )}
      captionLayout={captionLayout}
      formatters={{
        formatMonthDropdown: (date) => date.toLocaleString('default', { month: 'short' }),
        ...formatters,
      }}
      classNames={classNames}
      components={{
        Root: ({ className, rootRef, ...props }) => {
          return (
            <div
              data-slot='calendar'
              ref={rootRef}
              className={cn('rounded-lg', className, bordered && 'border-2 border-[--border-muted]')}
              {...props}
            />
          )
        },
        Chevron: ({ className, orientation, ...props }) => {
          if (orientation === 'left') {
            return <ChevronLeft size='24' className={className} {...props} />
          }

          if (orientation === 'right') {
            return <ChevronRight size='24' className={className} {...props} />
          }

          return <ChevronDown size='24' className={className} {...props} />
        },
        DayButton: CalendarDayButton,
        WeekNumber: ({ children, ...props }) => {
          return (
            <td {...props}>
              <div className='size-(--cell-size) flex items-center justify-center text-center'>{children}</div>
            </td>
          )
        },
        ...components,
      }}
      {...props}
    />
  )
}
