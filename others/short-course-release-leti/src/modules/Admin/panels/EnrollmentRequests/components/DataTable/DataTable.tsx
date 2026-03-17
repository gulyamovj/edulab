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

import { AvatarText, Badge, Button, Table, TableHead, TableHeader, TableRow } from '@new_components'
import { definitions } from '@schema'
import { pathOr } from 'ramda'
import { useFormContext } from 'react-hook-form'
import { AdminPanelCtx } from '@/modules/Admin/contexts/AdminPanelCtx'
import { RequestsCellData, columns as requestsCols } from './Columns'
import { DataTableToolbar } from './DataTableToolbar'
import { RequestsBodyContent } from './RequestsBodyContent'
import { DataTablePagination } from '@/modules/Admin/components/DataTable/DataTablePagination'
import { format } from 'date-fns'
import { formatPhoneNumber } from '@/helpers'
import { useTranslation } from 'react-i18next'

type Props = {
  pagedData: definitions['PageableContentDTO«List«EnrollmentListInfoDTO»»'] | null
  loading: boolean
}

export function DataTable({ pagedData }: Props) {
  const filterFormMethods = useFormContext()
  const ctx = React.useContext(AdminPanelCtx)
  const fetchList = ctx.fetchEnrollmentList!
  const { t } = useTranslation()

  const requestsTableData: RequestsCellData[] = (pagedData?.content ?? []).map((item, index) => ({
    id: item.id,
    index,
    name: (
      <AvatarText
        direction='vertical'
        size='sm'
        avatarProps={{ size: 'lg', src: item.student?.profile_pic?.original_url }}
        name={`${item?.student?.lastname || ''} ${item?.student?.firstname || ''}`}
        subtitle={item?.student?.position || ''}
      />
    ),
    phoneNumber: formatPhoneNumber(item?.student?.phone ?? '—'),
    course: item.course?.title || '',
    status: (
      <Badge
        size='sm'
        variant={
          item.manager_status?.value === 'NEW'
            ? 'secondary-info'
            : item.manager_status?.value === 'ENROLLED'
            ? 'primary-success'
            : item.manager_status?.value === 'REJECTED'
            ? 'primary-error'
            : 'secondary-neutral'
        }
      >
        {item.manager_status?.label || ''}
      </Badge>
    ),
    requestDate: item.requested_at ? format(item.requested_at, 'dd.MM.yyyy HH:mm') : '-',
    actions: (
      <Button variant='outline-neutral' size='md'>
        {t('view')}
      </Button>
    ),
  }))

  const table = useReactTable<RequestsCellData>({
    data: requestsTableData,
    columns: requestsCols as ColumnDef<RequestsCellData>[],
    state: {
      pagination: {
        pageIndex: +pathOr(0, ['pageable', 'pageNumber'], pagedData),
        pageSize: +pathOr(0, ['pageable', 'pageSize'], pagedData),
      },
    },
    onColumnFiltersChange: () => {
      fetchList({ ...filterFormMethods.getValues(), paid: true })
    },
    onPaginationChange() {
      fetchList({ ...filterFormMethods.getValues(), paid: true })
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
        <RequestsBodyContent
          table={table as ITable<RequestsCellData>}
          columns={requestsCols}
          pagedData={pagedData as definitions['PageableContentDTO«List«EnrollmentListInfoDTO»»']}
          fetchList={() => fetchList({ ...filterFormMethods.getValues(), paid: true })}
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
