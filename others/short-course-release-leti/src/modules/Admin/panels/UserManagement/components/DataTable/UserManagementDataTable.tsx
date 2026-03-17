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

import {
  AvatarText,
  Badge,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Table,
  TableHead,
  TableHeader,
  TableRow,
} from '@new_components'
import { definitions } from '@schema'
import { pathOr, propOr } from 'ramda'
import { useFormContext } from 'react-hook-form'
import { MoreHorizontal } from 'lucide-react'
import { AdminPanelCtx } from '@/modules/Admin/contexts/AdminPanelCtx'
import { columns, UserManagementCellData } from './Columns'
import { DataTableToolbar } from './DataTableToolbar'
import { UserManagementBodyContent } from './UserManagementBodyContent'
import { DataTablePagination } from '@/modules/Admin/components/DataTable/DataTablePagination'
import { formatPhoneNumber } from '@/helpers'

type Props = {
  pagedData: definitions['PageableContentDTO«List«UserShortInfoDTO»»'] | null
  loading: boolean
}

export function UserManagementDataTable({ pagedData }: Props) {
  const filterFormMethods = useFormContext()
  const ctx = React.useContext(AdminPanelCtx)
  const fetchList = ctx.fetchUserList!

  const data = ((pagedData?.content || []) as definitions['UserShortInfoDTO'][]).map((item, index) => ({
    id: item.id,
    index,
    name: (
      <AvatarText
        direction='vertical'
        size='sm'
        avatarProps={{ size: 'lg', src: item.profile_photo?.original_url }}
        name={`${propOr('', 'lastname', item)} ${propOr('', 'firstname', item)}`}
        subtitle={propOr('', 'position', item)}
      />
    ),
    phone: formatPhoneNumber(item.phone ?? '—'),
    email: item.email || '—',
    role: item.roles?.join(',') || '',
    //department: item.account_type_str || '',
    status: (
      <Badge
        size='sm'
        variant={
          item.status?.value === 'ACTIVE'
            ? 'secondary-accent'
            : item.status?.value === 'BLOCKED'
            ? 'secondary-error'
            : item.status?.value === 'DELETED'
            ? 'secondary-warning'
            : item.status?.value === 'INACTIVE'
            ? 'secondary-success'
            : item.status?.value === 'WAITING_VERIFICATION'
            ? 'secondary-info'
            : 'secondary-neutral'
        }
      >
        {item.status?.label || ''}
      </Badge>
    ),
    actions: (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant='ghost-neutral' className='h-8 w-8 p-0'>
            <span className='sr-only'>Open menu</span>
            <MoreHorizontal />
          </Button>
        </DropdownMenuTrigger>
        {/*<DropdownMenuContent
          align='end'
          onClick={(e) => {
            e.stopPropagation()
          }}
        >
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuItem>Copy payment ID</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>View customer</DropdownMenuItem>
          <DropdownMenuItem>View payment details</DropdownMenuItem>
        </DropdownMenuContent>*/}
      </DropdownMenu>
    ),
  }))

  const table = useReactTable<UserManagementCellData>({
    data,
    columns: columns as ColumnDef<UserManagementCellData>[],
    state: {
      pagination: {
        pageIndex: +pathOr(0, ['pageable', 'pageNumber'], pagedData),
        pageSize: +pathOr(0, ['pageable', 'pageSize'], pagedData),
      },
    },
    onColumnFiltersChange: () => {
      fetchList(filterFormMethods.getValues())
    },
    onPaginationChange() {
      fetchList(filterFormMethods.getValues())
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
                  <TableHead key={header.id}>
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                )
              })}
            </TableRow>
          ))}
        </TableHeader>

        <UserManagementBodyContent
          table={table as ITable<UserManagementCellData>}
          columns={columns}
          pagedData={pagedData as definitions['PageableContentDTO«List«UserShortInfoDTO»»']}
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
