import { ColumnDef, Table, flexRender } from '@tanstack/react-table'
import { TableBody, TableRow, TableCell } from '@new_components'
import { useTranslation } from 'react-i18next'
import { UserManagementCellData } from './Columns'
import { UserInfoSheet } from '../UserInfoSheet'
import { useSignal } from '@hooks'
import { SignalConsumer } from '@src/components'
import { definitions } from '@schema'

type Props = {
  table: Table<UserManagementCellData>
  columns: ColumnDef<UserManagementCellData>[]
  pagedData: definitions['PageableContentDTO«List«UserShortInfoDTO»»'] | null
}

export function UserManagementBodyContent({ table, columns, pagedData }: Props) {
  const { t } = useTranslation()
  const modalSignal = useSignal<{ state: boolean; item?: definitions['UserShortInfoDTO'] | null }>({
    state: false,
    item: null,
  })

  const rows = table.getRowModel().rows

  return (
    <>
      <TableBody>
        {rows?.length ? (
          rows.map((row) => (
            <TableRow
              key={row.id}
              className='cursor-pointer'
              onClick={() => {
                modalSignal((draft) => {
                  draft.item = pagedData?.content[row.original.index]
                  draft.state = true
                })
              }}
              data-state={row.getIsSelected() && 'selected'}
            >
              {row.getVisibleCells().map((cell) => (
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
      <SignalConsumer signal={modalSignal}>
        {({ value: { state, item }, signal }) => (
          <UserInfoSheet
            open={state}
            user={item}
            signal={signal}
            title={t('learnerInfo')}
            description={t('learnerInfo')}
          />
        )}
      </SignalConsumer>
    </>
  )
}
