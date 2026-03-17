import { ColumnDef, Table, flexRender } from '@tanstack/react-table'
import {
  TableBody,
  TableRow,
  TableCell,
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  Button,
  Loader,
} from '@src/new_components'
import RequestInfo from '../RequestInfo'
import { useTranslation } from 'react-i18next'
import { useSignal } from '@hooks'
import { definitions } from '@schema'
import { RequestsCellData } from './Columns'
import { SignalConsumer } from '@/components'
import { FormProvider, useForm } from 'react-hook-form'
import { enrollmentApi } from '@/modules/Enrollment/api'
import { toast } from 'sonner'
import { AdminPanelCtx } from '@/modules/Admin/contexts/AdminPanelCtx'
import { useContext } from 'react'
import { useSyncExternalStore } from 'use-sync-external-store/shim'
import { DateRange } from 'react-day-picker'

type SheetFormType = {
  status: { label: string; value: string }
  requested_course?: { label: string; value: number } | null
  start_end_date: DateRange | undefined
  month_count?: number
  id: number | null
}

type Props = {
  table: Table<RequestsCellData>
  columns: ColumnDef<RequestsCellData>[]
  pagedData: definitions['PageableContentDTO«List«EnrollmentListInfoDTO»»'] | null
  fetchList(): void
}

export function RequestsBodyContent({ table, columns, pagedData, fetchList }: Props) {
  const { t } = useTranslation()
  const rows = table.getRowModel().rows
  const formMethods = useForm<SheetFormType>()
  const { handleSubmit, reset, watch } = formMethods
  const ctx = useContext(AdminPanelCtx)
  const enrollmentListSignal = ctx.enrollmentListSignal!
  const { isLoading } = useSyncExternalStore(enrollmentListSignal.pureSubscribe, enrollmentListSignal.getValue)

  const learnerInfoSignal = useSignal<{ state: string; item: definitions['EnrollmentListInfoDTO'] | null }>({
    state: '',
    item: null,
  })

  const watchStatus = watch('status')

  function onSubmit(data: SheetFormType) {
    if (data) {
      enrollmentApi('status/{id}', 'put', {
        data: {
          status: data?.status?.value || '',
          start_date: data?.start_end_date?.from,
          end_date: data?.start_end_date?.to,
          new_course_id: data?.requested_course?.value,
          month_count: data?.month_count,
        },
        pathParams: {
          id: data?.id || 0,
        },
      })
        .then(() => {
          toast.success(t('updateStatusSuccess'), { richColors: true, position: 'top-right' })
          fetchList()
          learnerInfoSignal((draft) => {
            draft.state = ''
            draft.item = null
          })
        })
        .catch((err) => {
          toast.error(err?.data?.message || t('updateStatusError'), { richColors: true, position: 'top-right' })
        })
    }
  }

  return (
    <SignalConsumer signal={learnerInfoSignal}>
      {({ value: { state, item } }) => (
        <TableBody>
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={columns.length} className='h-[96px] text-center'>
                <Loader size='lg' variant='primary' />
              </TableCell>
            </TableRow>
          ) : rows?.length ? (
            rows.map((row) => (
              <Sheet
                key={row.id}
                open={state === row.id}
                onOpenChange={(value) => {
                  learnerInfoSignal((draft) => {
                    draft.state = value ? row.id : ''
                    if (pagedData?.content) {
                      draft.item = pagedData.content[row.original.index]
                    }
                  })

                  if (pagedData?.content[row.original.index]?.manager_status?.value === 'NEW') {
                    reset({
                      status: pagedData?.content[row.original.index]?.manager_status,
                      requested_course: {
                        label: pagedData?.content[row.original.index]?.course?.title || '',
                        value: pagedData?.content[row.original.index]?.course?.id || 0,
                      },
                      id: pagedData?.content[row.original.index]?.id,
                    })
                  }
                }}
              >
                <SheetTrigger asChild className='cursor-pointer'>
                  <TableRow data-state={row.getIsSelected() && 'selected'}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell
                        key={cell.id}
                        className={cell.column.id === 'actions' ? 'w-[1%] whitespace-nowrap' : ''}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                </SheetTrigger>
                <SheetContent side='right' description='Enrollment Request Information'>
                  <SheetHeader>
                    <SheetTitle>{t('requestInformation')}</SheetTitle>
                  </SheetHeader>

                  <FormProvider {...formMethods}>
                    <RequestInfo item={item} />
                  </FormProvider>

                  <SheetFooter>
                    {item?.manager_status?.value === 'NEW' &&
                      (watchStatus?.value === 'ENROLLED' || watchStatus?.value === 'REJECTED') && (
                        <Button variant='primary-accent' size='lg' onClick={handleSubmit(onSubmit)}>
                          {watchStatus?.value === 'REJECTED' ? t('rejectToCourse') : t('enrollToCourse')}
                        </Button>
                      )}
                    <Button
                      block
                      variant='secondary-neutral'
                      size='lg'
                      onClick={() => {
                        learnerInfoSignal((draft) => {
                          draft.state = ''
                          draft.item = null
                        })
                      }}
                    >
                      {t('close')}
                    </Button>
                  </SheetFooter>
                </SheetContent>
              </Sheet>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className='h-[96px] text-center'>
                {t('noResults')}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      )}
    </SignalConsumer>
  )
}
