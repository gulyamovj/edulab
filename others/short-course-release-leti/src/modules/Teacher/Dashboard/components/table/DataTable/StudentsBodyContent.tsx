import { ColumnDef, Table, flexRender } from '@tanstack/react-table'
import { TableBody, TableCell, TableRow } from '@src/new_components'
import { useTranslation } from 'react-i18next'
import { StudentStatsCellData } from './Columns'

type Props = {
  table: Table<StudentStatsCellData>
  columns: ColumnDef<StudentStatsCellData>[]
}

export function StudentsBodyContent({ table, columns }: Props) {
  const { t } = useTranslation()
  const rows = table.getRowModel().rows

  return (
    <TableBody>
      {rows?.length ? (
        rows.map((row) => (
          <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
            {row.getVisibleCells().map((cell) => (
              <TableCell key={cell.id} className={cell.column.id === 'actions' ? 'w-[1%] whitespace-nowrap' : ''}>
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </TableCell>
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
