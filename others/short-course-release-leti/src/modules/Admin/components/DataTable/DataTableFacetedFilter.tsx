import { Column } from '@tanstack/react-table'

import { cn } from '@utils'
import { Badge, Button, Separator } from '@new_components'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@src/new_components/core/Command/Command'
import { Popover, PopoverContent, PopoverTrigger } from '@src/new_components/core/Popover/Popover'
import { CheckIcon, Plus } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export type FilterOption = {
  label: string
  value: number | string
}

interface DataTableFacetedFilter<TData, TValue> {
  column?: Column<TData, TValue>
  title?: string
  options: FilterOption[]
  loading?: boolean
  selectedOptions: { label: string; value: number | string }[]
  onSelected: (option?: { label: string; value: string | number }) => void
}

export function DataTableFacetedFilter<TData, TValue>({
  column,
  title,
  options,
  selectedOptions,
  onSelected,
}: DataTableFacetedFilter<TData, TValue>) {
  const { t } = useTranslation()
  const facets = column?.getFacetedUniqueValues()

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          leftContent={<Plus />}
          variant='outline-neutral'
          className='shrink-0 [&_svg]:!size-[--size-20]'
          rightContent={
            selectedOptions?.length > 0 && (
              <div className='flex shrink-0 items-center gap-[--space-x2]'>
                <Separator orientation='vertical' className='h-[--size-16] w-[1px]' />
                <div className='hidden gap-[--space-x2] lg:flex'>
                  <Badge size='sm' variant='secondary-neutral'>
                    {selectedOptions.length}
                  </Badge>
                </div>
              </div>
            )
          }
        >
          {title}
        </Button>
      </PopoverTrigger>
      <PopoverContent className='min-w-[240px] p-0' align='start'>
        <Command shouldFilter>
          <CommandInput placeholder={title} />
          <CommandList>
            <CommandEmpty>{t('noResultsFound')}</CommandEmpty>
            <CommandGroup>
              {options.map((option) => {
                return (
                  <CommandItem
                    key={option.value}
                    value={`${option.label}`}
                    onSelect={() => {
                      onSelected(option)
                    }}
                  >
                    <div
                      className={cn(
                        'flex size-[--size-16] items-center justify-center rounded-sm border-2 border-[--border-soft]',
                        selectedOptions?.find((item) => item.value === option.value)
                          ? 'bg-[--accent-default] text-[--accent-on-accent]'
                          : '[&_svg]:invisible',
                      )}
                    >
                      <CheckIcon className={cn('size-[--size-16]')} />
                    </div>

                    <span>{option.label}</span>
                    {facets?.get(option.value) && (
                      <span className='font-mono ml-auto flex size-[--size-16] items-center justify-center text-xs'>
                        {facets.get(option.value)}
                      </span>
                    )}
                  </CommandItem>
                )
              })}
            </CommandGroup>
            {selectedOptions?.length > 0 && (
              <>
                <CommandSeparator />
                <CommandGroup>
                  <CommandItem
                    onSelect={() => {
                      onSelected()
                    }}
                    className='justify-center text-center'
                  >
                    {t('clearFilters')}
                  </CommandItem>
                </CommandGroup>
              </>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
