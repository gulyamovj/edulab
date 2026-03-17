import { ColumnDef, Table, flexRender } from '@tanstack/react-table'
import {
  TableBody,
  TableRow,
  TableCell,
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@src/new_components'
import { SignalConsumer } from '@src/components'
import LearnerInfo from '../LearnerInfo'
import { useTranslation } from 'react-i18next'
import { useSignal } from '@hooks'
import { definitions } from '@schema'
import { AnalyticsCellData } from './Columns'

type Props = {
  table: Table<AnalyticsCellData>
  columns: ColumnDef<AnalyticsCellData>[]
  pagedData: definitions['PageableContentDTO«List«EnrollmentListInfoDTO»»'] | null
}

export function AnalyticsBodyContent({ table, columns, pagedData }: Props) {
  const { t } = useTranslation()
  const rows = table.getRowModel().rows

  const learnerInfoSignal = useSignal<{ state: boolean; item: definitions['EnrollmentListInfoDTO'] | null }>({
    state: false,
    item: null,
  })

  return (
    <TableBody>
      {rows?.length ? (
        rows.map((row) => (
          <Sheet
            key={row.id}
            onOpenChange={(value) => {
              learnerInfoSignal((draft) => {
                draft.state = value
                if (pagedData?.content) {
                  draft.item = pagedData.content[row.original.index]
                }
              })
            }}
          >
            <SheetTrigger asChild className='cursor-pointer'>
              <TableRow data-state={row.getIsSelected() && 'selected'}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id} className={cell.column.id === 'actions' ? 'w-[1%] whitespace-nowrap' : ''}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            </SheetTrigger>
            <SheetContent side='right' description='Analytics'>
              <SheetHeader>
                <SheetTitle>{t('learnerOverview')}</SheetTitle>
              </SheetHeader>

              <SignalConsumer signal={learnerInfoSignal}>
                {({ value: { item, state } }) => <LearnerInfo state={state} item={item} />}
              </SignalConsumer>
            </SheetContent>
          </Sheet>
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
