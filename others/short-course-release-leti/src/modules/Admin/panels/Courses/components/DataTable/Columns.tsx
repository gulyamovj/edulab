'use client'

import { ColumnDef } from '@tanstack/react-table'
import { DataTableColumnHeader } from '../../../../components/DataTable/DataTableColumnHeader'
import i18n from '@src/lib/i18n/i18-next'

export type AnalyticsCellData = {
  name: React.JSX.Element
  course: string
  progress: number
  score: string
  activity: string
  status: React.JSX.Element
  index: number
}

const t = i18n.t.bind(i18n)
export const columns: ColumnDef<AnalyticsCellData>[] = [
  {
    accessorKey: 'name',
    header: t('name'),
    cell: (row) => row.getValue(),
  },
  {
    accessorKey: 'course',
    header: ({ column }) => <DataTableColumnHeader column={column} title={t('course')} />,
    accessorFn: (row) => row.course,
  },
  {
    accessorKey: 'progress',
    header: ({ column }) => <DataTableColumnHeader column={column} title={t('progress')} />,
    accessorFn: (row) => row.progress,
  },
  {
    accessorKey: 'score',
    header: ({ column }) => <DataTableColumnHeader column={column} title={t('score')} />,
    accessorFn: (row) => row.score,
  },
  {
    accessorKey: 'activity',
    header: ({ column }) => <DataTableColumnHeader column={column} title={t('activity')} />,
    accessorFn: (row) => row.activity,
  },
  {
    accessorKey: 'status',
    header: ({ column }) => <DataTableColumnHeader column={column} title={t('status')} />,
    cell: (row) => row.getValue(),
  },
]
