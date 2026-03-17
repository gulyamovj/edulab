import { type Column } from '@tanstack/react-table'

import { cn } from '@utils'
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@new_components'
import { ArrowDownIcon, ArrowUpIcon, ChevronsUpDown, EyeOff } from 'lucide-react'
import { useTranslation } from 'react-i18next'

type DataTableColumnHeaderProps<TData, TValue> = React.HTMLAttributes<HTMLDivElement> & {
  column: Column<TData, TValue>
  title: string
}

export function DataTableColumnHeader<TData, TValue>({
  column,
  title,
  className,
}: DataTableColumnHeaderProps<TData, TValue>) {
  const { t } = useTranslation()
  if (!column.getCanSort()) {
    return <div className={cn(className)}>{title}</div>
  }

  return (
    <div className={cn('flex items-center gap-[--space-x2]', className)}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            aria-label={
              column.getIsSorted() === 'desc'
                ? `Sorted descending. Click to sort ascending.`
                : column.getIsSorted() === 'asc'
                ? `Sorted ascending. Click to sort descending.`
                : `Not sorted. Click to sort ascending.`
            }
            rightContent={
              column.getIsSorted() === 'desc' ? (
                <ArrowDownIcon />
              ) : column.getIsSorted() === 'asc' ? (
                <ArrowUpIcon />
              ) : (
                <ChevronsUpDown />
              )
            }
            variant='ghost-neutral'
            size='sm'
            className='-ml-[--space-x3]'
          >
            {title}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align='start'>
          <DropdownMenuItem
            className='base-footnote px-[--space-x2] py-[--space-x1-5] text-[--foreground-default]'
            aria-label='Sort ascending'
            onClick={() => column.toggleSorting(false)}
          >
            <span className='icon'>
              <ArrowUpIcon className='text-[--foreground-muted]' aria-hidden='true' />
            </span>

            {t('asc')}
          </DropdownMenuItem>
          <DropdownMenuItem
            className='base-footnote px-[--space-x2] py-[--space-x1-5] text-[--foreground-default]'
            aria-label='Sort descending'
            onClick={() => column.toggleSorting(true)}
          >
            <span className='icon'>
              <ArrowDownIcon className='text-[--foreground-muted]' aria-hidden='true' />
            </span>

            {t('desc')}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            className='base-footnote px-[--space-x2] py-[--space-x1-5] text-[--foreground-default]'
            aria-label='Hide column'
            onClick={() => column.toggleVisibility(false)}
          >
            <span className='icon'>
              <EyeOff className='text-[--foreground-muted]' aria-hidden='true' />
            </span>
            {t('hide')}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
