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

import { AvatarText, Table, TableHead, TableHeader, TableRow } from '@new_components'
import { definitions } from '@schema'
import { FormProvider, useForm } from 'react-hook-form'
import { StudentStatsCellData, columns as studentStatsCols } from './Columns'
import { StudentsBodyContent } from './StudentsBodyContent'
import { DataTableToolbar } from './DataTableToolbar'
import { DataTablePagination } from './DataTablePagination'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { enrollmentApi } from '@/modules/Enrollment/api'
import { getRouteApi } from '@tanstack/react-router'
import { isNil, pathOr } from 'ramda'
import { useEffect, useState } from 'react'
import { errorToast } from '@/utils'
import { formatActivityTime, formatDaysLeft, formatPhoneNumber } from '@/helpers'
import { getQuery } from '@utils'

const Router = getRouteApi('/authorizedLayout/teacherLayout/teacher/dashboard')

export type StudentsTabFormFields = {
  page: number
  sort: string
  size: number
  search: string
  role: { label: string; value: number }[]
  department: { label: string; value: number }[]
  course: { label: string; value: number }[]
  status: { label: string; value: string }[]
}

const defaultValues = {
  page: 0,
  sort: '',
  size: 10,
  search: '',
  course: [],
  status: [],
  department: [],
  role: [],
}

export function StudentsDataTable() {
  const navigate = Router.useNavigate()
  const [params, setParams] = useState<Record<string, unknown> & { search?: string; size?: number; page?: number }>(() => {
    const query = getQuery()
    return {
      ...query,
      page: +(query.page as number) || 0,
      sort: '',
      size: +(query.size as number) || 10,
    }
  })

  const { data: pagedData } = useQuery({
    queryKey: [enrollmentApi.url, 'list', { ...params }],
    enabled: !!params,
    placeholderData: keepPreviousData,
    queryFn: async () => {
      try {
        return enrollmentApi('', 'get', { params }).then((response) => response.data)
      } catch (error) {
        errorToast(error)
        return null
      }
    },
  })

  const filterFormMethods = useForm<StudentsTabFormFields>({ defaultValues })

  useEffect(() => {
    if (!pagedData) {
      return
    }

    const values: Record<string, unknown> = filterFormMethods.getValues()
    for (const key in pagedData?.params) {
      values[key] = pagedData.params[key]
      filterFormMethods.reset(values as StudentsTabFormFields)
    }
  }, [pagedData])

  function pushQueryParam(queryParams: Record<string, unknown> & { search?: string; size?: number; page?: number }) {
    navigate({
      search: (state) => {
        const newQuery = { ...state, ...queryParams }
        Object.keys(queryParams).map((key) => {
          const value = queryParams[key]
          if (isNil(value)) {
            delete newQuery[key as keyof typeof newQuery]
          } else {
            if (Array.isArray(value)) {
              if (value.length === 1) {
                newQuery[key as keyof typeof newQuery] = value[0]
              } else {
                newQuery[key as keyof typeof newQuery] = value.join(',') as never
              }
            }
          }
        })

        setParams(newQuery)

        return {
          ...newQuery,
          ...('search' in newQuery && { search: decodeURIComponent(newQuery.search!) }),
        }
      },
    })
  }

  const data: StudentStatsCellData[] = ((pagedData?.content || []) as definitions['EnrollmentListInfoDTO'][]).map(
    (item, index) => {
      return {
        index,
        name: (
          <AvatarText
            direction='vertical'
            size='sm'
            avatarProps={{ size: 'lg', src: item.student?.profile_pic?.original_url }}
            name={`${pathOr('', ['student', 'lastname'], item)} ${pathOr('', ['student', 'firstname'], item)}`}
            subtitle={item?.student?.phone ? formatPhoneNumber(item.student.phone) : pathOr('', ['student', 'position'], item)}
          />
        ),
        course: item.course?.title || '-',
        overall_progress: item.overall_progress_str ?? '-',
        last_activity: (
          <span className='base-paragraph-2 text-[--foreground-default]'>{formatActivityTime(item.last_activity)}</span>
        ),
        days_left: <span className='base-paragraph-2 text-[--foreground-default]'>{formatDaysLeft(item.days_left)}</span>,
        // actions: (
        //   <Button variant='outline-neutral' size='md'>
        //     {t('view')}
        //   </Button>
        // ),
      }
    },
  )

  const table = useReactTable<StudentStatsCellData>({
    data,
    columns: studentStatsCols as ColumnDef<StudentStatsCellData>[],
    state: {
      pagination: {
        pageIndex: +pathOr(0, ['pageable', 'pageNumber'], pagedData),
        pageSize: +pathOr(0, ['pageable', 'pageSize'], pagedData),
      },
    },
    onColumnFiltersChange() {},
    onPaginationChange() {},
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
    <FormProvider {...filterFormMethods}>
      <div className='rounded-xl border-2 border-[--border-muted] bg-[--background-surface-1]'>
        <DataTableToolbar table={table} pushQueryParam={pushQueryParam} />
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
          <StudentsBodyContent table={table as ITable<StudentStatsCellData>} columns={studentStatsCols} />
        </Table>
        <DataTablePagination
          table={table}
          pageable={pagedData?.pageable}
          totalElements={pagedData?.total_elements || 0}
          pushQueryParam={pushQueryParam}
        />
      </div>
    </FormProvider>
  )
}
