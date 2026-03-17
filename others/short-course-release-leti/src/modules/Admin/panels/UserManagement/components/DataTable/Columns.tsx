'use client'

import { ColumnDef } from '@tanstack/react-table'
import { DataTableColumnHeader } from '../../../../components/DataTable/DataTableColumnHeader'
import i18n from '@src/lib/i18n/i18-next'

export type UserManagementCellData = {
  name: React.JSX.Element
  phone: string
  email: string
  role: string
  status: React.JSX.Element
  actions: React.JSX.Element
  index: number
}

const t = i18n.t.bind(i18n)
export const columns: ColumnDef<UserManagementCellData>[] = [
  {
    accessorKey: 'name',
    header: t('name'),
    cell: (row) => row.getValue(),
  },
  {
    accessorKey: 'phone',
    header: ({ column }) => <DataTableColumnHeader column={column} title={t('phoneNumber')} />,
    accessorFn: (row) => row.phone,
  },
  {
    accessorKey: 'email',
    header: ({ column }) => <DataTableColumnHeader column={column} title={t('email')} />,
    accessorFn: (row) => row.email,
  },
  {
    accessorKey: 'role',
    header: ({ column }) => <DataTableColumnHeader column={column} title={t('role')} />,
    accessorFn: (row) => row.role,
  },
  {
    accessorKey: 'status',
    header: ({ column }) => <DataTableColumnHeader column={column} title={t('status')} />,
    cell: (row) => row.getValue(),
  },
  {
    accessorKey: 'actions',
    header: t('actions'),
    cell: (row) => row.getValue(),
  },
]
