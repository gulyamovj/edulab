import { Button, InputField } from '@src/new_components'
import type { Table } from '@tanstack/react-table'
import { useCallback, useEffect } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { debounce } from 'lodash'
import { DataTableViewOptions } from '@/modules/Admin/components/DataTable/DataTableViewOptions'
import { DataTableFacetedFilter } from '@/modules/Admin/components/DataTable/DataTableFacetedFilter'
import { X } from 'lucide-react'
import { StudentsTabFormFields } from './StudentsDataTable'
import { courseApi } from '@src/modules/Course/api'
import { useSignal } from '@hooks'
import { toast } from 'sonner'
import { SignalConsumerWithSelector } from '@src/components'
import { getRouteApi } from '@tanstack/react-router'
import { any } from 'ramda'

type DataTableToolbarProps<TData> = {
  table: Table<TData>
  pushQueryParam: (params: Record<string, unknown> & { search?: string; size?: number; page?: number }) => void
}

type OptionsSignal = {
  course: { loading: boolean; options: { label: string; value: number }[] }
}

type SearchState = {
  [x: string]: unknown
  search?: string
  size?: number
  page?: number
  course?: string | number
  role?: string
  department?: string
  last_activity_from?: string | number
  last_activity_to?: string | number
  days_left_from?: string | number
  days_left_to?: string | number
}

const Route = getRouteApi('/authorizedLayout/teacherLayout/teacher/dashboard')

export function DataTableToolbar<TData>({ table, pushQueryParam }: DataTableToolbarProps<TData>) {
  const { t } = useTranslation()
  const { getValues, control, setValue, reset } = useFormContext<StudentsTabFormFields>()
  const optionsSignal = useSignal<OptionsSignal>({
    course: { loading: false, options: [] },
  })

  const courseSearchParam = Route.useSearch({ select: (state: SearchState) => state?.course })

  const selectedCourseIds =
    typeof courseSearchParam === 'string'
      ? courseSearchParam.split(',')
      : typeof courseSearchParam === 'number'
      ? [courseSearchParam]
      : []

  const debouncedFilter = useCallback(
    debounce((params: Record<string, unknown> & { search?: string; size?: number; page?: number }) => {
      pushQueryParam(params)
    }, 800),
    [],
  )

  const isFiltered = !!selectedCourseIds.length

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
  }, [])

  function onCourseSelected(option?: { label: string; value: number | string }) {
    if (!option) {
      setValue('course', [])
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
    const joined = !values.length ? null : values.length === 1 ? +values[0].value : values.map((item) => item.value).join(',')

    debouncedFilter({ course: joined })
  }

  return (
    <div className='flex items-center justify-between gap-[--space-x2] border-b border-[--border-muted] px-[--space-x4] py-[--space-x3]'>
      <div className='left flex grow items-center justify-start gap-[--space-x2-5]'>
        <div className='w-full max-w-[200px] shrink-0'>
          <Controller
            control={control}
            name='search'
            render={({ field }) => (
              <InputField
                {...field}
                onChange={(e) => {
                  field.onChange(e)
                  const value = (e as string).trim()
                  debouncedFilter({ search: value })
                }}
                placeholder={t('search')}
                size='md'
                bordered
              />
            )}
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
                  title={t('course')}
                  options={options}
                  selectedOptions={selectedCourses}
                />
              ) : null
            }}
          </SignalConsumerWithSelector>

          {isFiltered && (
            <Button
              leftContent={<X />}
              variant='ghost-neutral'
              onClick={() => {
                const params = {
                  course: null,
                  last_activity_from: null,
                  last_activity_to: null,
                  days_left_from: null,
                  days_left_to: null,
                }

                reset({ ...getValues(), course: [] })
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
          <DataTableViewOptions table={table} />
        </div>
      </div>
    </div>
  )
}
