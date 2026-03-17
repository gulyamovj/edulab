import {
  ColumnDef,
  Table as ITable,
  flexRender,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table'
import * as React from 'react'

import { AvatarText, Button, Table, TableHead, TableHeader, TableRow } from '@new_components'
import { definitions } from '@schema'
import { pathOr } from 'ramda'
import { useFormContext } from 'react-hook-form'
import { AdminPanelCtx } from '@/modules/Admin/contexts/AdminPanelCtx'
import { AnalyticsCellData, columns as analyticsCols } from './Columns'
import { AnalyticsBodyContent } from './AnalyticsBodyContent'
import { DataTablePagination } from '@/modules/Admin/components/DataTable/DataTablePagination'
import { DataTableToolbar } from './DataTableToolbar'
import { formatActivityTime, formatDaysLeft, formatPhoneNumber } from '@/helpers'
import { useTranslation } from 'react-i18next'

type Props = {
  pagedData: definitions['PageableContentDTO«List«EnrollmentListInfoDTO»»'] | null
  loading: boolean
}

export function AnalyticsDataTable({ pagedData }: Props) {
  const filterFormMethods = useFormContext()
  const ctx = React.useContext(AdminPanelCtx)
  const fetchList = ctx.fetchEnrollmentList
  const { t } = useTranslation()

  const data = ((pagedData?.content || []) as definitions['EnrollmentListInfoDTO'][]).map((item, index) => {
    return {
      id: item.id!,
      index,
      name: (
        <AvatarText
          direction='vertical'
          size='sm'
          avatarProps={{ size: 'lg', src: item.student?.profile_pic?.original_url }}
          name={`${pathOr('', ['student', 'lastname'], item)} ${pathOr('', ['student', 'firstname'], item)}`}
          subtitle={
            item?.student?.phone ? formatPhoneNumber(item.student.phone) : pathOr('', ['student', 'position'], item)
          }
        />
      ),
      course: item.course?.title || '-',
      overall_progress: item.overall_progress_str ?? '-',
      last_activity: (
        <span className='base-paragraph-2 text-[--foreground-default]'>{formatActivityTime(item.last_activity)}</span>
      ),
      days_left: (
        <span className='base-paragraph-2 text-[--foreground-default]'>{formatDaysLeft(item.days_left)}</span>
      ),
      actions: (
        <Button variant='outline-neutral' size='md'>
          {t('view')}
        </Button>
      ),
      //status: (
      //  <Badge
      //    size='sm'
      //    variant={
      //      item.status?.value === 'ACTIVE'
      //        ? 'secondary-accent'
      //        : item.status?.value === 'NOT_STARTED'
      //        ? 'secondary-error'
      //        : item.status?.value === 'FINISHED'
      //        ? 'secondary-success'
      //        : 'secondary-neutral'
      //    }
      //  >
      //    {item.status?.label || ''}
      //  </Badge>
      //),
    }
  })

  const table = useReactTable<AnalyticsCellData>({
    data,
    columns: analyticsCols as ColumnDef<AnalyticsCellData>[],
    state: {
      pagination: {
        pageIndex: +pathOr(0, ['pageable', 'pageNumber'], pagedData),
        pageSize: +pathOr(0, ['pageable', 'pageSize'], pagedData),
      },
    },
    onColumnFiltersChange: () => {
      fetchList?.(filterFormMethods.getValues())
    },
    onPaginationChange() {
      fetchList?.(filterFormMethods.getValues())
    },
    manualFiltering: true,
    manualPagination: true,
    pageCount: pagedData?.total_pages || -1,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
  })

  return (
    <div className='rounded-xl border-2 border-[--border-muted] bg-[--background-surface-1]'>
      <DataTableToolbar table={table} />
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <TableHead
                    key={header.id}
                    className={header.column.id === 'actions' ? 'w-[1%] whitespace-nowrap' : ''}
                  >
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                )
              })}
            </TableRow>
          ))}
        </TableHeader>
        <AnalyticsBodyContent
          table={table as ITable<AnalyticsCellData>}
          columns={analyticsCols}
          pagedData={pagedData as definitions['PageableContentDTO«List«EnrollmentListInfoDTO»»']}
        />
      </Table>
      <DataTablePagination
        table={table}
        pageable={pagedData?.pageable}
        totalElements={pagedData?.total_elements || 0}
      />
    </div>
  )
}
