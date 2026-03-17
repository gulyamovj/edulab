'use client'

import * as React from 'react'
import { cn } from '@utils'

type TableProps = React.ComponentProps<'table'>

const Table = React.forwardRef<HTMLTableElement, TableProps>(({ className, ...props }, ref) => {
  return (
    <div className='relative w-full overflow-auto'>
      <table
        ref={ref}
        data-slot='table'
        className={cn('base-paragraph-2 w-full caption-bottom text-[--foreground-default]', className)}
        {...props}
      />
    </div>
  )
})

type TableHeaderProps = {} & React.ComponentProps<'thead'>

const TableHeader = React.forwardRef<HTMLTableSectionElement, TableHeaderProps>(({ className, ...props }, ref) => {
  return (
    <thead
      ref={ref}
      data-slot='table-header'
      className={cn('[&_tr]:border-b [&_tr]:border-[--border-muted]', className)}
      {...props}
    />
  )
})

type TableBodyProps = {} & React.ComponentProps<'tbody'>

const TableBody = React.forwardRef<HTMLTableSectionElement, TableBodyProps>(({ className, ...props }, ref) => {
  return <tbody ref={ref} data-slot='table-body' className={cn('[&_tr:last-child]:border-0', className)} {...props} />
})

//function TableFooter({ className, ...props }: React.ComponentProps<'tfoot'>) {
//  return (
//    <tfoot
//      data-slot='table-footer'
//      className={cn('bg-muted/50 border-t font-medium [&>tr]:last:border-b-0', className)}
//      {...props}
//    />
//  )
//}

type TableRowProps = {} & React.ComponentProps<'tr'>

const TableRow = React.forwardRef<HTMLTableRowElement, TableRowProps>(({ className, ...props }, ref) => {
  return (
    <tr
      ref={ref}
      data-slot='table-row'
      className={cn(
        'border-b border-[--border-muted] transition-colors hover:bg-[--neutral-container-default] data-[state=selected]:bg-[--neutral-container-default]',
        className,
      )}
      {...props}
    />
  )
})

type TableHeadProps = {} & React.ComponentProps<'th'>

const TableHead = React.forwardRef<HTMLTableCellElement, TableHeadProps>(({ className, ...props }, ref) => {
  return (
    <th
      ref={ref}
      data-slot='table-head'
      className={cn(
        'base-footnote h-[--size-40] px-[--space-x4] py-0 text-left align-middle text-[--neutral-default] [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]',
        className,
      )}
      {...props}
    />
  )
})

type TableCellProps = {} & React.ComponentProps<'td'>

const TableCell = React.forwardRef<HTMLTableDataCellElement, TableCellProps>(({ className, ...props }, ref) => {
  return (
    <td
      ref={ref}
      data-slot='table-cell'
      className={cn(
        'h-[--size-48] px-[--space-x4] py-0 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]',
        className,
      )}
      {...props}
    />
  )
})

//function TableCaption({ className, ...props }: React.ComponentProps<'caption'>) {
//  return (
//    <caption data-slot='table-caption' className={cn('text-muted-foreground mt-4 text-sm', className)} {...props} />
//  )
//}

export {
  Table,
  TableHeader,
  TableBody,
  //TableFooter,
  TableHead,
  TableRow,
  TableCell,
  //TableCaption,
}
