'use client'

import { ColumnDef } from '@tanstack/react-table'
import i18n from '@src/lib/i18n/i18-next'
import { DataTableColumnHeader } from '@/modules/Admin/components/DataTable/DataTableColumnHeader'

export type StudentStatsCellData = {
  name: React.JSX.Element
  course: string
  overall_progress: string
  last_activity: React.JSX.Element
  days_left: React.JSX.Element
  // actions: React.JSX.Element
  index: number
}

const t = i18n.t.bind(i18n)
export const columns: ColumnDef<StudentStatsCellData>[] = [
  {
    accessorKey: 'name',
    header: t('name'),
    cell: (row) => row.getValue(),
  },
  {
    accessorKey: 'course',
    header: ({ column }) => <DataTableColumnHeader column={column} title={t('course')} />,
    accessorFn: (row) => row.course,
    cell: (row) => row.getValue(),
  },
  {
    accessorKey: 'progress',
    header: ({ column }) => <DataTableColumnHeader column={column} title={t('progress')} />,
    accessorFn: (row) => row.overall_progress,
    cell: (row) => row.getValue(),
  },
  {
    accessorKey: 'lastActivity',
    header: ({ column }) => <DataTableColumnHeader column={column} title={t('lastActivity')} />,
    accessorFn: (row) => row.last_activity,
    cell: (row) => row.getValue(),
  },
  {
    accessorKey: 'daysLeft',
    header: ({ column }) => <DataTableColumnHeader column={column} title={t('daysLeft')} />,
    accessorFn: (row) => row.days_left,
    cell: (row) => row.getValue(),
  },
  // {
  //   accessorKey: 'actions',
  //   header: () => <span className='sr-only'>{t('actions')}</span>,
  //   accessorFn: (row) => row.actions,
  //   cell: (row) => row.getValue(),
  //   enableHiding: false,
  // },
]
