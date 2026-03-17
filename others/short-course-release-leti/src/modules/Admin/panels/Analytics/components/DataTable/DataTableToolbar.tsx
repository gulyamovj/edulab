import { Badge, Button, InputField, Popover, PopoverContent, PopoverTrigger, Separator } from '@src/new_components'
import type { Table } from '@tanstack/react-table'
import { KeyboardEvent, useCallback, useContext, useEffect, useState } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { debounce } from 'lodash'
import { DataTableViewOptions } from '../../../../components/DataTable/DataTableViewOptions'
import { DataTableFacetedFilter } from '../../../../components/DataTable/DataTableFacetedFilter'
import { Plus, X } from 'lucide-react'
import { FormFields } from '../LearningAnalytics'
import { getQuery } from '@src/utils'
import { getRouteApi } from '@tanstack/react-router'
import { any } from 'ramda'
import { courseApi } from '@src/modules/Course/api'
import { useSignal } from '@hooks'
import { toast } from 'sonner'
import { SignalConsumer, SignalConsumerWithSelector } from '@src/components'
import { exportApi } from '@src/modules/ExcelReport/api'
import { AdminPanelCtx } from '@src/modules/Admin/contexts/AdminPanelCtx'
import { Excel } from '@src/assets/icons'

type T = {
  [x: string]: unknown
  search?: string
  size?: number
  page?: number
  course?: string
  role?: string
  department?: string
  last_activity_from?: string | number
  last_activity_to?: string | number
  days_left_from?: string | number
  days_left_to?: string | number
}

type DataTableToolbarProps<TData> = {
  table: Table<TData>
}

type OptionsSignal = {
  course: { loading: boolean; options: { label: string; value: number }[] }
}

function toInputString(value?: string | number | null) {
  return value == null ? '' : `${value}`
}

function getRangeLabel(from?: string | number | null, to?: string | number | null) {
  const fromValue = toInputString(from)
  const toValue = toInputString(to)
  if (!fromValue && !toValue) return null
  if (fromValue && toValue) return `${fromValue}-${toValue}`
  return fromValue || toValue
}

function getRangeSubmitDisabled(fromRaw: string, toRaw: string) {
  const fromTrimmed = fromRaw.trim()
  const toTrimmed = toRaw.trim()
  if (!fromTrimmed && !toTrimmed) return true

  const parsedFrom = fromTrimmed === '' ? null : Number(fromTrimmed)
  const parsedTo = toTrimmed === '' ? null : Number(toTrimmed)

  if ((parsedFrom !== null && Number.isNaN(parsedFrom)) || (parsedTo !== null && Number.isNaN(parsedTo))) return true
  if (parsedFrom !== null && parsedTo !== null && parsedFrom > parsedTo) return true

  return false
}

function normalizeNonNegativeInput(value: string) {
  const digitsOnly = value.replace(/\D+/g, '')
  if (!digitsOnly) return ''
  return digitsOnly.replace(/^0+(?=\d)/, '')
}

// CHANGED: Updated route path to reflect new AuthorizedLayout hierarchy
const Route = getRouteApi('/authorizedLayout/adminLayout/admin/panel')

export function DataTableToolbar<TData>({ table }: DataTableToolbarProps<TData>) {
  const { t } = useTranslation()
  const ctx = useContext(AdminPanelCtx)
  const { getValues, control, setValue, reset } = useFormContext<FormFields>()
  const fetchList = ctx.fetchEnrollmentList!
  const pushQueryParam = ctx.pushQueryParam!
  const [lastActivityFrom, setLastActivityFrom] = useState('')
  const [lastActivityTo, setLastActivityTo] = useState('')
  const [daysLeftFrom, setDaysLeftFrom] = useState('')
  const [daysLeftTo, setDaysLeftTo] = useState('')
  const [isLastActivityPopoverOpen, setIsLastActivityPopoverOpen] = useState(false)
  const [isDaysLeftPopoverOpen, setIsDaysLeftPopoverOpen] = useState(false)
  const optionsSignal = useSignal<OptionsSignal>({
    course: { loading: false, options: [] },
  })
  const reportLoadingSignal = useSignal(false)
  const courseSearchParam = Route.useSearch({ select: (state: T) => state?.course })
  const lastActivityFromSearchParam = Route.useSearch({ select: (state: T) => state?.last_activity_from })
  const lastActivityToSearchParam = Route.useSearch({ select: (state: T) => state?.last_activity_to })
  const daysLeftFromSearchParam = Route.useSearch({ select: (state: T) => state?.days_left_from })
  const daysLeftToSearchParam = Route.useSearch({ select: (state: T) => state?.days_left_to })

  const selectedCourseIds =
    typeof courseSearchParam === 'string'
      ? courseSearchParam.split(',')
      : typeof courseSearchParam === 'number'
      ? [courseSearchParam]
      : []

  const debouncedFilter = useCallback(debounce(fetchList, 800), [])
  const lastActivityRangeLabel = getRangeLabel(lastActivityFromSearchParam, lastActivityToSearchParam)
  const daysLeftRangeLabel = getRangeLabel(daysLeftFromSearchParam, daysLeftToSearchParam)
  const isLastActivitySubmitDisabled = getRangeSubmitDisabled(lastActivityFrom, lastActivityTo)
  const isDaysLeftSubmitDisabled = getRangeSubmitDisabled(daysLeftFrom, daysLeftTo)
  const isFiltered = !!(
    selectedCourseIds.length ||
    lastActivityFromSearchParam != null ||
    lastActivityToSearchParam != null ||
    daysLeftFromSearchParam != null ||
    daysLeftToSearchParam != null
  )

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

  useEffect(() => {
    setLastActivityFrom(toInputString(lastActivityFromSearchParam))
    setLastActivityTo(toInputString(lastActivityToSearchParam))
    setDaysLeftFrom(toInputString(daysLeftFromSearchParam))
    setDaysLeftTo(toInputString(daysLeftToSearchParam))
  }, [lastActivityFromSearchParam, lastActivityToSearchParam, daysLeftFromSearchParam, daysLeftToSearchParam])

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

  function onLastActivitySubmit() {
    if (isLastActivitySubmitDisabled) return

    const parsedFrom = lastActivityFrom.trim() === '' ? null : Number(lastActivityFrom.trim())
    const parsedTo = lastActivityTo.trim() === '' ? null : Number(lastActivityTo.trim())
    const params = {
      last_activity_from: parsedFrom === null || Number.isNaN(parsedFrom) ? null : parsedFrom,
      last_activity_to: parsedTo === null || Number.isNaN(parsedTo) ? null : parsedTo,
    }
    pushQueryParam(params)
    debouncedFilter(params)
    setIsLastActivityPopoverOpen(false)
  }

  function onDaysLeftSubmit() {
    if (isDaysLeftSubmitDisabled) return

    const parsedFrom = daysLeftFrom.trim() === '' ? null : Number(daysLeftFrom.trim())
    const parsedTo = daysLeftTo.trim() === '' ? null : Number(daysLeftTo.trim())
    const params = {
      days_left_from: parsedFrom === null || Number.isNaN(parsedFrom) ? null : parsedFrom,
      days_left_to: parsedTo === null || Number.isNaN(parsedTo) ? null : parsedTo,
    }
    pushQueryParam(params)
    debouncedFilter(params)
    setIsDaysLeftPopoverOpen(false)
  }

  function handleRangeEnterSubmit(e: KeyboardEvent<HTMLInputElement>, disabled: boolean, submit: () => void) {
    if (e.key !== 'Enter') return
    e.preventDefault()
    if (disabled) return
    submit()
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
                  pushQueryParam({ search: value })
                  debouncedFilter({ ...getQuery(), search: value })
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

          {/*<Popover open={isLastActivityPopoverOpen} onOpenChange={setIsLastActivityPopoverOpen}>
            <PopoverTrigger asChild>
              <Button
                leftContent={<Plus />}
                variant='outline-neutral'
                className='shrink-0 [&_svg]:!size-[--size-20]'
                rightContent={
                  lastActivityRangeLabel && (
                    <div className='flex shrink-0 items-center gap-[--space-x2]'>
                      <Separator orientation='vertical' className='h-[--size-16] w-[1px]' />
                      <Badge size='sm' variant='secondary-neutral'>
                        {lastActivityRangeLabel}
                      </Badge>
                    </div>
                  )
                }
              >
                {t('lastActivity')}
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className='min-w-[320px] max-w-[420px] py-[--space-x2] pl-[--space-x4] pr-[--space-x2]'
              align='start'
            >
              <div className='flex items-center justify-between gap-[--space-x4]'>
                <div className='flex grow items-center gap-[--space-x3]'>
                  <div className='flex items-center gap-[--space-x2]'>
                    <span className='base-paragraph-1 text-[--foreground-default]'>{t('from')}</span>
                    <InputField
                      value={lastActivityFrom}
                      onChange={(value) => setLastActivityFrom(normalizeNonNegativeInput(value as string))}
                      onKeyDown={(e) =>
                        handleRangeEnterSubmit(e as KeyboardEvent<HTMLInputElement>, isLastActivitySubmitDisabled, onLastActivitySubmit)
                      }
                      placeholder={t('hours')}
                      size='md'
                      bordered
                    />
                  </div>

                  <div className='flex items-center gap-[--space-x2]'>
                    <span className='base-paragraph-1 text-[--foreground-default]'>{t('to')}</span>
                    <InputField
                      value={lastActivityTo}
                      onChange={(value) => setLastActivityTo(normalizeNonNegativeInput(value as string))}
                      onKeyDown={(e) =>
                        handleRangeEnterSubmit(e as KeyboardEvent<HTMLInputElement>, isLastActivitySubmitDisabled, onLastActivitySubmit)
                      }
                      placeholder={t('hours')}
                      size='md'
                      bordered
                    />
                  </div>
                </div>

                <Button
                  size='md'
                  variant='primary-accent'
                  onClick={onLastActivitySubmit}
                  disabled={isLastActivitySubmitDisabled}
                >
                  {t('submit')}
                </Button>
              </div>
            </PopoverContent>
          </Popover>*/}

          {/*<Popover open={isDaysLeftPopoverOpen} onOpenChange={setIsDaysLeftPopoverOpen}>
            <PopoverTrigger asChild>
              <Button
                leftContent={<Plus />}
                variant='outline-neutral'
                className='shrink-0 [&_svg]:!size-[--size-20]'
                rightContent={
                  daysLeftRangeLabel && (
                    <div className='flex shrink-0 items-center gap-[--space-x2]'>
                      <Separator orientation='vertical' className='h-[--size-16] w-[1px]' />
                      <Badge size='sm' variant='secondary-neutral'>
                        {daysLeftRangeLabel}
                      </Badge>
                    </div>
                  )
                }
              >
                {t('daysLeft')}
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className='min-w-[320px] max-w-[420px] py-[--space-x2] pl-[--space-x4] pr-[--space-x2]'
              align='start'
            >
              <div className='flex items-center justify-between gap-[--space-x4]'>
                <div className='flex grow items-center gap-[--space-x3]'>
                  <div className='flex items-center gap-[--space-x2]'>
                    <span className='base-paragraph-1 text-[--foreground-default]'>{t('from')}</span>
                    <InputField
                      value={daysLeftFrom}
                      onChange={(value) => setDaysLeftFrom(normalizeNonNegativeInput(value as string))}
                      onKeyDown={(e) =>
                        handleRangeEnterSubmit(e as KeyboardEvent<HTMLInputElement>, isDaysLeftSubmitDisabled, onDaysLeftSubmit)
                      }
                      placeholder={t('days')}
                      size='md'
                      bordered
                    />
                  </div>

                  <div className='flex items-center gap-[--space-x2]'>
                    <span className='base-paragraph-1 text-[--foreground-default]'>{t('to')}</span>
                    <InputField
                      value={daysLeftTo}
                      onChange={(value) => setDaysLeftTo(normalizeNonNegativeInput(value as string))}
                      onKeyDown={(e) =>
                        handleRangeEnterSubmit(e as KeyboardEvent<HTMLInputElement>, isDaysLeftSubmitDisabled, onDaysLeftSubmit)
                      }
                      placeholder={t('days')}
                      size='md'
                      bordered
                    />
                  </div>
                </div>

                <Button
                  size='md'
                  variant='primary-accent'
                  onClick={onDaysLeftSubmit}
                  disabled={isDaysLeftSubmitDisabled}
                >
                  {t('submit')}
                </Button>
              </div>
            </PopoverContent>
          </Popover>*/}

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
                setLastActivityFrom('')
                setLastActivityTo('')
                setDaysLeftFrom('')
                setDaysLeftTo('')
                reset({ ...getValues(), course: [] })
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
          {/*<SignalConsumer signal={reportLoadingSignal}>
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
          </SignalConsumer>*/}
          <DataTableViewOptions table={table} />
        </div>
      </div>
    </div>
  )
}
