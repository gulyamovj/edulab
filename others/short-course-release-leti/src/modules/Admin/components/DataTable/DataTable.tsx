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
import { DataTablePagination } from './DataTablePagination'
import { DataTableBodyContentDefault } from './DataTableBodyContentDefault'
import { AnalyticsBodyContent } from '../../panels/Analytics/components/DataTable/AnalyticsBodyContent'
import { DataTableToolbar as AnalyticsToolbar } from '../../panels/Analytics/components/DataTable/DataTableToolbar'
import { DataTableToolbar as UserManagementToolbar } from '../../panels/UserManagement/components/DataTable/DataTableToolbar'
import { UserManagementBodyContent } from '../../panels/UserManagement/components/DataTable/UserManagementBodyContent'
import { AnalyticsCellData, columns as analyticsCols } from '../../panels/Analytics/components/DataTable/Columns'
import {
  UserManagementCellData,
  columns as userManagementCols,
} from '../../panels/UserManagement/components/DataTable/Columns'
import { TAB } from '../../pages/AdminPanel'
import { AdminPanelCtx } from '../../contexts/AdminPanelCtx'
import { MoreHorizontal } from 'lucide-react'
import { useRouter } from '@tanstack/react-router'
import { formatActivityTime, formatDaysLeft, formatPhoneNumber } from '@/helpers'

type Props<T extends TAB> = {
  pagedData: T extends 'analytics'
    ? definitions['PageableContentDTO«List«EnrollmentListInfoDTO»»'] | null
    : T extends 'user-management'
    ? definitions['PageableContentDTO«List«UserShortInfoDTO»»'] | null
    : never
  loading: boolean
}

export function DataTable<T extends TAB>({ pagedData }: Props<T>) {
  const filterFormMethods = useFormContext()
  const ctx = React.useContext(AdminPanelCtx)
  const router = useRouter()
  const pathname = router.state.location.pathname
  const isAnalyticsTab = pathname.endsWith('analytics')
  const isUserManagementTab = pathname.endsWith('user-management')
  const fetchList = isAnalyticsTab
    ? ctx.fetchEnrollmentList!
    : isUserManagementTab
    ? ctx.fetchUserList!
    : () => console.warn('Unknown tab!')

  const analyticsTableData = ((pagedData?.content || []) as definitions['EnrollmentListInfoDTO'][]).map(
    (item, index) => {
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
            View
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
    },
  )

  const userManagementTableData = ((pagedData?.content || []) as definitions['UserShortInfoDTO'][]).map(
    (item, index) => ({
      id: item.id,
      index,
      name: (
        <AvatarText
          direction='vertical'
          size='sm'
          avatarProps={{ size: 'lg', src: item.profile_photo?.original_url }}
          name={`${propOr('', 'lastname', item)} ${propOr('', 'firstname', item)}`}
          //subtitle={propOr('', 'position', item)}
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
          <DropdownMenuContent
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
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    }),
  )

  const data = isAnalyticsTab ? analyticsTableData : isUserManagementTab ? userManagementTableData : []

  const table = useReactTable<AnalyticsCellData | UserManagementCellData>({
    data,
    columns: (isAnalyticsTab ? analyticsCols : userManagementCols) as ColumnDef<
      AnalyticsCellData | UserManagementCellData
    >[],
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
      {isAnalyticsTab ? <AnalyticsToolbar table={table} /> : <UserManagementToolbar table={table} />}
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
        {isAnalyticsTab ? (
          <AnalyticsBodyContent
            table={table as ITable<AnalyticsCellData>}
            columns={analyticsCols}
            pagedData={pagedData as definitions['PageableContentDTO«List«EnrollmentListInfoDTO»»']}
          />
        ) : isUserManagementTab ? (
          <UserManagementBodyContent
            table={table as ITable<UserManagementCellData>}
            columns={userManagementCols}
            pagedData={pagedData as definitions['PageableContentDTO«List«UserShortInfoDTO»»']}
          />
        ) : (
          <DataTableBodyContentDefault table={table} columns={[]} pagedData={null} />
        )}
      </Table>
      <DataTablePagination
        table={table}
        pageable={pagedData?.pageable}
        totalElements={pagedData?.total_elements || 0}
      />
    </div>
  )
}
