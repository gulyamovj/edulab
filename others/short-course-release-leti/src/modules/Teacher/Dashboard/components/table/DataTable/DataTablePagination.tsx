import { type Table } from '@tanstack/react-table'

import { ButtonIcon } from '@new_components'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@new_components'
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react'
import { definitions } from '@schema'
import { useTranslation } from 'react-i18next'
import { useFormContext } from 'react-hook-form'
import { StudentsTabFormFields } from '../../tabs/StudentsTab'

interface DataTablePaginationProps<TData> {
  table: Table<TData>
  pageSizeOptions?: number[]
  pageable?: definitions['PageableResponseDTO']
  totalElements: number
  context?: React.Context<any>
  pushQueryParam: (params: Record<string, unknown> & { search?: string; size?: number; page?: number }) => void
}

export function DataTablePagination<TData>({
  table,
  pageable,
  pageSizeOptions = [10, 20, 30, 40, 50],
  totalElements,
  pushQueryParam,
}: DataTablePaginationProps<TData>) {
  const { setValue } = useFormContext<StudentsTabFormFields>()
  const { t } = useTranslation()

  return (
    <div className='flex items-center justify-between border-t border-[--border-muted] px-[--space-x4] py-[--space-x3]'>
      <div className='base-footnote grow text-[--foreground-soft]'>
        {table.getFilteredSelectedRowModel().rows.length > 0 && (
          <span>
            {table.getFilteredSelectedRowModel().rows.length} of {table.getFilteredRowModel().rows.length} row(s)
            selected.&nbsp;
          </span>
        )}

        {t('outOf', { selected: table.getFilteredRowModel().rows.length, total: totalElements })}
      </div>
      <div className='flex grow items-center justify-end gap-[--space-x10]'>
        <div className='flex items-center justify-end gap-[--space-x3]'>
          <p className='base-footnote text-[--foreground-default]'>{t('rowsPerPage')}</p>
          <Select
            value={`${table.getState().pagination.pageSize}`}
            onValueChange={(value) => {
              table.setPageSize(+value)
              setValue('size', +value)
              pushQueryParam({ size: +value })
            }}
          >
            <SelectTrigger size='md' className='w-[70px]'>
              <SelectValue placeholder={table.getState().pagination.pageSize} />
            </SelectTrigger>
            <SelectContent side='top' className='min-w-max'>
              {pageSizeOptions.map((pageSize) => (
                <SelectItem key={pageSize} value={`${pageSize}`}>
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className='flex items-center justify-end gap-[--space-x6]'>
          <div className='base-footnote min-w-[100px] text-[--foreground-default]'>
            {t('pageOf', { current: table.getState().pagination.pageIndex + 1, total: table.getPageCount() })}
          </div>
          <div className='flex items-center gap-[--space-x2]'>
            <ButtonIcon
              variant='outline-neutral'
              icon={<ChevronsLeft />}
              onClick={() => {
                setValue('page', 0)
                pushQueryParam({ page: 0 })
                table.setPageIndex(0)
              }}
              disabled={!table.getCanPreviousPage()}
            >
              <span className='sr-only'>{t('goToFirstPage')}</span>
            </ButtonIcon>
            <ButtonIcon
              variant='outline-neutral'
              icon={<ChevronLeft />}
              onClick={() => {
                if (typeof pageable?.pageNumber !== 'undefined') {
                  const page = pageable!.pageNumber! - 1
                  setValue('page', pageable!.pageNumber! - 1)
                  pushQueryParam({ page })
                  table.setPageIndex(page)
                }
              }}
              disabled={!table.getCanPreviousPage()}
            >
              <span className='sr-only'>{t('goToPreviousPage')}</span>
            </ButtonIcon>
            <ButtonIcon
              variant='outline-neutral'
              icon={<ChevronRight />}
              onClick={() => {
                if (typeof pageable?.pageNumber !== 'undefined') {
                  const page = pageable!.pageNumber! + 1
                  setValue('page', page)
                  pushQueryParam({ page })
                  table.setPageIndex(pageable!.pageNumber! + 1)
                }
              }}
              disabled={!table.getCanNextPage()}
            >
              <span className='sr-only'>{t('goToNextPage')}</span>
            </ButtonIcon>
            <ButtonIcon
              variant='outline-neutral'
              icon={<ChevronsRight />}
              onClick={() => {
                const page = table.getPageCount() - 1
                setValue('page', page)
                pushQueryParam({ page })
                table.setPageIndex(page)
              }}
              disabled={!table.getCanNextPage()}
            >
              <span className='sr-only'>{t('goToLastPage')}</span>
            </ButtonIcon>
          </div>
        </div>
      </div>
    </div>
  )
}
