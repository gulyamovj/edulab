import { flexRender } from '@tanstack/react-table'
import { TableBody, TableCell, TableRow } from '@new_components'
import React from 'react'
import { useTranslation } from 'react-i18next'

type DataTableBodyContentDefaultProps = {
  table: any
  columns: any
  pagedData: null
}

export function DataTableBodyContentDefault({ table, columns }: DataTableBodyContentDefaultProps) {
  const { t } = useTranslation()
  const rows = table.getRowModel().rows

  return (
    <TableBody>
      {rows?.length ? (
        rows.map((row: any) => (
          <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
            {row.getVisibleCells().map((cell: any) => (
              <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
            ))}
          </TableRow>
        ))
      ) : (
        <TableRow>
          <TableCell colSpan={columns.length} className='h-[96px] text-center'>
            {t('noResults')}
          </TableCell>
        </TableRow>
      )}
    </TableBody>
  )
}
