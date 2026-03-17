import { Button, InputField } from '@src/new_components'
import type { Table } from '@tanstack/react-table'
import { ChangeEvent, useCallback, useContext, useEffect } from 'react'
import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { debounce } from 'lodash'
import { DataTableViewOptions } from '../../../../components/DataTable/DataTableViewOptions'
import { DataTableFacetedFilter } from '../../../../components/DataTable/DataTableFacetedFilter'
import { X } from 'lucide-react'
import { FormFields } from '../AdminPanelCourses'
import { getQuery } from '@src/utils'
import { getRouteApi } from '@tanstack/react-router'
import { any } from 'ramda'
import { courseApi } from '@src/modules/Course/api'
import { useSignal } from '@hooks'
import { toast } from 'sonner'
import { typesApi } from '@src/modules/Types/api'
import { SignalConsumer, SignalConsumerWithSelector } from '@src/components'
import { exportApi } from '@src/modules/ExcelReport/api'
import { AdminPanelCtx } from '@src/modules/Admin/contexts/AdminPanelCtx'
import { Excel } from '@src/assets/icons'

type DataTableToolbarProps<TData> = {
  table: Table<TData>
}

type OptionsSignal = {
  course: { loading: boolean; options: { label: string; value: number }[] }
  status: { loading: boolean; options: { label: string; value: string }[] }
}

// CHANGED: Updated route path to reflect new AuthorizedLayout hierarchy
const Route = getRouteApi('/authorizedLayout/adminLayout/admin/panel')

export function DataTableToolbar<TData>({ table }: DataTableToolbarProps<TData>) {
  const { t } = useTranslation()
  const ctx = useContext(AdminPanelCtx)
  const { getValues, register, setValue, reset } = useFormContext<FormFields>()
  const fetchList = ctx.fetchEnrollmentList!
  const pushQueryParam = ctx.pushQueryParam!
  const optionsSignal = useSignal<OptionsSignal>({
    course: { loading: false, options: [] },
    status: { loading: false, options: [] },
  })
  const reportLoadingSignal = useSignal(false)
  const searchInputProps = register('search')
  const courseSearchParam = Route.useSearch({ select: (state) => ('course' in state ? state.course : null) })
  const statusSearchParam = Route.useSearch({ select: (state) => ('status' in state ? state.status : null) })
  const selectedStatusValues = statusSearchParam ? (statusSearchParam as string).split(',') : []

  const selectedCourseIds =
    typeof courseSearchParam === 'string'
      ? courseSearchParam.split(',')
      : typeof courseSearchParam === 'number'
      ? [courseSearchParam]
      : []

  const debouncedFilter = useCallback(debounce(fetchList, 800), [])
  const isFiltered = !!(selectedCourseIds.length || selectedStatusValues.length)

  useEffect(() => {
    optionsSignal((draft) => {
      draft.course.loading = true
    })
    courseApi('all', 'get')
      .then(({ data }) => {
        optionsSignal((draft) => {
          draft.course.loading = false
          draft.course.options = data.map((item) => ({ label: item.title || '', value: item.id || -1 }))
        })
      })
      .catch((error) => {
        optionsSignal((draft) => {
          draft.course.loading = false
        })
        toast.error(error?.data?.message || 'Error', {
          position: 'top-right',
          richColors: true,
        })
      })
    optionsSignal((draft) => {
      draft.status.loading = true
    })
    typesApi('{variable}', 'get', { pathParams: { variable: 'enrollment_status' } })
      .then(({ data }) => {
        optionsSignal((draft) => {
          draft.status.loading = false
          draft.status.options = data as unknown as { label: string; value: string }[]
        })
      })
      .catch((error) => {
        optionsSignal((draft) => {
          draft.status.loading = false
        })
        toast.error(error?.data?.message || 'Error', {
          position: 'top-right',
          richColors: true,
        })
      })
  }, [])

  function onCourseSelected(option?: { label: string; value: number | string }) {
    if (!option) {
      setValue('course', [])
      pushQueryParam({ course: null })
      debouncedFilter({ course: null })
      return
    }
    let values = getValues('course')

    if (!values.find((item) => `${item.value}` === `${option.value}`)) {
      values.push(option as { label: string; value: number })
    } else {
      values = values.filter((item) => `${item.value}` !== `${option.value}`)
    }
    setValue('course', values)
    const joined = !values.length
      ? null
      : values.length === 1
      ? +values[0].value
      : values.map((item) => item.value).join(',')
    pushQueryParam({ course: joined })
    debouncedFilter({ course: joined })
  }

  function onStatusSelected(option?: { label: string; value: number | string }) {
    if (!option) {
      setValue('status', [])
      pushQueryParam({ status: null })
      debouncedFilter({ status: null })
      return
    }
    let values = getValues('status')
    if (!values.find((item) => item.value === option.value)) {
      values.push(option as { label: string; value: string })
    } else {
      values = values.filter((item) => `${item.value}` !== `${option.value}`)
    }
    setValue('status', values)
    const joined = !values.length
      ? null
      : values.length === 1
      ? values[0].value
      : values.map((item) => item.value).join(',')
    pushQueryParam({ status: joined })
    debouncedFilter({ status: joined })
  }

  return (
    <div className='flex items-center justify-between gap-[--space-x2] border-b border-[--border-muted] px-[--space-x4] py-[--space-x3]'>
      <div className='left flex grow items-center justify-start gap-[--space-x2-5]'>
        <div className='w-full max-w-[200px] shrink-0'>
          <InputField
            {...searchInputProps}
            onChange={(e) => {
              searchInputProps.onChange(e as ChangeEvent<HTMLInputElement>)
              const value = (e as ChangeEvent<HTMLInputElement>).target.value.trim()
              pushQueryParam({ search: value })
              debouncedFilter({ ...getQuery(), search: value })
            }}
            placeholder={t('search')}
            size='md'
            bordered
          />
        </div>
        <div className='flex items-center gap-[--space-x2-5]'>
          <SignalConsumerWithSelector signal={optionsSignal} selector={(selection) => selection.course}>
            {({ value: { options, loading } }) => {
              const selectedCourses = options.filter((option) =>
                any((selectedCourseId) => +(selectedCourseId as string) === +option.value)(selectedCourseIds),
              )
              return table.getColumn('course') ? (
                <DataTableFacetedFilter
                  loading={loading}
                  column={table.getColumn('course')}
                  onSelected={onCourseSelected}
                  title='Course'
                  options={options}
                  selectedOptions={selectedCourses}
                />
              ) : null
            }}
          </SignalConsumerWithSelector>

          <SignalConsumerWithSelector signal={optionsSignal} selector={(selection) => selection.status}>
            {({ value: { options, loading } }) => {
              const selectedStatuses = options.filter((option) =>
                any((selectedStatus) => selectedStatus === option.value)(selectedStatusValues),
              )
              return table.getColumn('status') ? (
                <DataTableFacetedFilter
                  loading={loading}
                  column={table.getColumn('status')}
                  title='Period'
                  onSelected={onStatusSelected}
                  selectedOptions={selectedStatuses}
                  options={options}
                />
              ) : null
            }}
          </SignalConsumerWithSelector>

          {isFiltered && (
            <Button
              leftContent={<X />}
              variant='ghost-neutral'
              onClick={() => {
                const params = { course: null, status: null }
                reset({ ...getValues(), course: [], status: [] })
                pushQueryParam(params)
                debouncedFilter(params)
              }}
            >
              {t('reset')}
            </Button>
          )}
        </div>
      </div>
      <div className='right flex shrink-0 items-center justify-end'>
        <div className='flex items-center gap-[--space-x2]'>
          <SignalConsumer signal={reportLoadingSignal}>
            {({ value: isLoading }) => (
              <Button
                loading={isLoading}
                className='[&_svg]:size-[--size-20]'
                onClick={() => {
                  reportLoadingSignal.value = true
                  exportApi('', 'post', {
                    data: {
                      type: 'ENROLLMENT_LIST',
                      ...getQuery(),
                    },
                  })
                    .then(({ data }) => {
                      data
                      if (data.url) {
                        const link = document.createElement('a')
                        link.href = data.url
                        link.target = '_blank'
                        link.click()
                      }
                    })
                    .catch((error) => {
                      toast.error(error?.message || error?.data?.message || 'Error', {
                        position: 'top-right',
                        richColors: true,
                      })
                    })
                    .finally(() => {
                      reportLoadingSignal.value = false
                    })
                }}
                leftContent={<Excel />}
                variant='outline-neutral'
              >
                {t('export')}
              </Button>
            )}
          </SignalConsumer>
          <DataTableViewOptions table={table} />
        </div>
      </div>
    </div>
  )
}
