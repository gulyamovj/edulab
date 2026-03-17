import * as React from 'react'

import { Button, Popover, PopoverContent, PopoverTrigger } from '@/new_components'
import { Calendar } from '../Calendar/Calendar'
import { DateRange } from 'react-day-picker'
import { Calendar1 } from 'iconsax-react'
import { useTranslation } from 'react-i18next'
import { format } from 'date-fns'

type Props = {
  setValue: (value?: DateRange) => void
}

export function DatePicker({ setValue }: Props) {
  const { t } = useTranslation()
  const [dateRange, setDateRange] = React.useState<DateRange | undefined>()

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant='outline-neutral'
          className='justify-between'
          size='lg'
          rightContent={<Calendar1 variant='Outline' />}
        >
          {dateRange?.from && dateRange?.to
            ? `${format(dateRange.from, 'dd.MM.yyyy')} - ${format(dateRange.to, 'dd.MM.yyyy')}`
            : t('courseStart&EndDate')}
        </Button>
      </PopoverTrigger>

      <PopoverContent className='w-auto p-0'>
        <Calendar
          mode='range'
          defaultMonth={dateRange?.from}
          selected={dateRange}
          onSelect={(e) => {
            setDateRange(e)
            setValue(e)
          }}
          className='rounded-lg border shadow-sm'
        />
      </PopoverContent>
    </Popover>
  )
}
