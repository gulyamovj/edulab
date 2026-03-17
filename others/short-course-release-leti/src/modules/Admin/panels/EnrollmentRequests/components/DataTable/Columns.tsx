'use client'

import { ColumnDef } from '@tanstack/react-table'
import { DataTableColumnHeader } from '../../../../components/DataTable/DataTableColumnHeader'
import i18n from '@src/lib/i18n/i18-next'

export type RequestsCellData = {
  name: React.JSX.Element
  phoneNumber: string
  course: string
  status: React.JSX.Element
  requestDate: string
  actions: React.JSX.Element
  index: number
}

const t = i18n.t.bind(i18n)
export const columns: ColumnDef<RequestsCellData>[] = [
  {
    accessorKey: 'name',
    header: t('name'),
    cell: (row) => row.getValue(),
  },
  {
    accessorKey: 'phoneNumber',
    header: ({ column }) => <DataTableColumnHeader column={column} title={t('phoneNumber')} />,
    accessorFn: (row) => row.phoneNumber,
  },
  {
    accessorKey: 'course',
    header: ({ column }) => <DataTableColumnHeader column={column} title={t('course')} />,
    accessorFn: (row) => row.course,
  },
  {
    accessorKey: 'status',
    header: ({ column }) => <DataTableColumnHeader column={column} title={t('status')} />,
    cell: (row) => row.getValue(),
  },
  {
    accessorKey: 'requestDate',
    header: ({ column }) => <DataTableColumnHeader column={column} title={t('requestDate')} />,
    accessorFn: (row) => row.requestDate,
  },
  {
    accessorKey: 'actions',
    header: () => <span className='sr-only'>{t('actions')}</span>,
    cell: (row) => row.getValue(),
  },
]
