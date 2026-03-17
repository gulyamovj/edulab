import { definitions } from '@schema'
import { useTranslation } from 'react-i18next'
import { addHours, addMonths, format } from 'date-fns'
import { Controller, useFormContext } from 'react-hook-form'
import { Badge, Calendar, Chip, ChipGroup, SingleSelectField } from '@/new_components'
import { DateRange } from 'react-day-picker'
import { formatPhoneNumber } from '@/helpers'
import { months, statusOptions } from '../constants/progressStatus'
import { useSignal } from '@/hooks'
import { useEffect, useMemo, useState } from 'react'
import { courseApi } from '@/modules/Course/api'
import { toast } from 'sonner'
import { SignalConsumer } from '@/components'
import { InfoCircle } from 'iconsax-react'

type Props = {
  item: definitions['EnrollmentListInfoDTO'] | null
}

export default function RequestInfo({ item }: Props) {
  const { t } = useTranslation()
  const optionsSignal = useSignal<{ loading: boolean; options: { label: string; value: number }[] }>({
    loading: false,
    options: [],
  })
  const { control, setValue, watch } = useFormContext<{
    requested_course: { label: string; value: number }
    status: { label: string; value: string }
    start_end_date?: DateRange
    month_count?: number
  }>()

  const watchStatus = watch('status')
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [selectedDuration, setSelectedDuration] = useState<string>('1')
  const durationMonths = Number.parseInt(selectedDuration, 10)
  const accessEndDate = useMemo(
    () => (Number.isNaN(durationMonths) || !selectedDate ? undefined : addMonths(selectedDate, durationMonths)),
    [durationMonths, selectedDate],
  )

  function toDate(value?: number) {
    const READ_TIME_OFFSET_HOURS = 5
    if (!value) return undefined
    const timestamp = value < 1_000_000_000_000 ? value * 1000 : value
    const date = addHours(new Date(timestamp), READ_TIME_OFFSET_HOURS)
    return Number.isNaN(date.getTime()) ? undefined : date
  }

  useEffect(() => {
    if (watchStatus?.value === 'ENROLLED') {
      if (selectedDate && accessEndDate) {
        setValue('start_end_date', {
          from: selectedDate,
          to: accessEndDate,
        })
        if (!Number.isNaN(durationMonths)) {
          setValue('month_count', durationMonths)
        }
      }
      return
    }

    setValue('start_end_date', undefined)
    setValue('month_count', undefined)
  }, [accessEndDate, selectedDate, setValue, watchStatus?.value, durationMonths])

  useEffect(() => {
    optionsSignal((draft) => {
      draft.loading = true
    })

    courseApi('all', 'get')
      .then((res) => {
        optionsSignal((draft) => {
          draft.loading = false
          draft.options =
            res.data?.map((item) => ({
              label: item.title || '-',
              value: item?.id ?? 0,
            })) || []
        })
      })
      .catch((err) => {
        toast.error(err?.error?.message || err?.message || t('somethingWentWrong'), {
          richColors: true,
          position: 'top-right',
        })
        optionsSignal((draft) => {
          draft.loading = false
        })
      })
  }, [])

  return (
    <div className='__body flex flex-grow flex-col gap-[--space-x6] overflow-auto p-[--space-x4]'>
      <div className='__top flex flex-col gap-[--space-x8]'>
        <div className='__info grid grid-cols-2 gap-[--space-1]'>
          <div className='col-span-2 flex flex-col items-start gap-[--space-x2-5] rounded-md bg-[--neutral-container-soft] p-[--space-x2-5]'>
            <span className='base-caption-1 text-[--foreground-soft]'>{t('name')}</span>
            <span className='base-headline-2 text-[--foreground-default]'>{`${item?.student?.lastname || ''} ${
              item?.student?.firstname || ''
            }`}</span>
          </div>

          <div className='col-span-1 flex flex-col items-start gap-[--space-x2-5] rounded-md bg-[--neutral-container-soft] p-[--space-x2-5]'>
            <span className='base-caption-1 text-[--foreground-soft]'>{t('phoneNumber')}</span>
            <span className='base-headline-2 text-[--foreground-default]'>
              {formatPhoneNumber(item?.student?.phone ?? '—')}
            </span>
          </div>

          <div className='col-span-1 flex flex-col items-start gap-[--space-x2-5] rounded-md bg-[--neutral-container-soft] p-[--space-x2-5]'>
            <span className='base-caption-1 text-[--foreground-soft]'>{t('requestDate')}</span>
            <span className='base-headline-2 text-[--foreground-default]'>
              {item?.requested_at ? format(item.requested_at, 'dd.MM.yyyy HH:mm') : '-'}
            </span>
          </div>
        </div>

        <div className='_items flex flex-col gap-[--space-1]'>
          {item?.manager_status?.value === 'NEW' ? (
            <div className='flex flex-col gap-[--space-x2]'>
              <SignalConsumer signal={optionsSignal}>
                {({ value: { loading, options } }) => (
                  <Controller
                    name='requested_course'
                    control={control}
                    defaultValue={{ label: item?.course?.title || '', value: item?.course?.id || 0 }}
                    render={({ field }) => (
                      <SingleSelectField
                        {...field}
                        size='lg'
                        label='Requested course'
                        placeholder='Select course'
                        options={options}
                        loading={loading}
                      />
                    )}
                  />
                )}
              </SignalConsumer>

              <Controller
                name='status'
                control={control}
                render={({ field }) => (
                  <SingleSelectField {...field} size='lg' label={t('status')} options={statusOptions} />
                )}
              />

              {/* <DatePicker setValue={(value?: DateRange) => setValue('start_end_date', value)} /> */}
              {watchStatus?.value === 'ENROLLED' ? (
                <div className='flex flex-col gap-[--space-x3] rounded-lg border-2 border-[--border-muted] p-[--space-x4]'>
                  <h1 className='base-headline-1 text-[--foreground-default]'>Course start & end date</h1>

                  <div className='__calendar_body flex flex-col gap-[--space-x1-5]'>
                    <p className='base-caption-1-caps text-[--foreground-muted]'>Access start date</p>

                    <Calendar
                      mode='single'
                      selected={selectedDate}
                      defaultMonth={selectedDate}
                      onSelect={(value) => {
                        if (value) {
                          setSelectedDate(value)
                        }
                      }}
                      bordered
                    />
                  </div>

                  <div className='__access_duration flex flex-col gap-[--space-x1-5]'>
                    <p className='base-caption-1-caps text-[--foreground-muted]'>Access duration (in months)</p>

                    <ChipGroup
                      value={selectedDuration}
                      onValueChange={(val) => {
                        if (val) {
                          setSelectedDuration(val)
                          const parsedDuration = Number.parseInt(val, 10)
                          if (!Number.isNaN(parsedDuration)) {
                            setValue('month_count', parsedDuration)
                          }
                        }
                      }}
                      className='grid grid-cols-6 gap-[--space-1]'
                    >
                      {months.map((item) => (
                        <Chip key={item.id} value={`${item.id}`} variant='outline'>
                          {item.title}
                        </Chip>
                      ))}
                    </ChipGroup>
                  </div>

                  {!accessEndDate ? null : (
                    <div className='__message flex items-center justify-center gap-[--space-x2] rounded-lg bg-[--neutral-container-default] p-[--space-x3]'>
                      <InfoCircle size='24' variant='Linear' />

                      <p className='base-text text-[--foreground-default]'>
                        {t('courseAccessPeriod', {
                          start: format(selectedDate, 'dd.MM.yyyy'),
                          end: format(accessEndDate, 'dd.MM.yyyy'),
                        })}
                      </p>
                    </div>
                  )}
                </div>
              ) : null}
            </div>
          ) : (
            <div className='flex flex-col gap-[--space-x4] rounded-lg border-2 border-[--border-muted] p-[--space-x4]'>
              <div className='flex justify-between'>
                <p className='base-paragraph-1 text-[--foreground-muted]'>{t('course')}</p>

                <p className='base-paragraph-2 text-[--foreground-default]'>{item?.course?.title || '-'}</p>
              </div>

              <div className='flex justify-between'>
                <p className='base-paragraph-1 text-[--foreground-muted]'>{t('status')}</p>

                <Badge variant={item?.manager_status?.value === 'ENROLLED' ? 'primary-success' : 'primary-error'}>
                  {item?.manager_status?.label || '-'}
                </Badge>
              </div>

              {item?.valid_from && item?.valid_until ? (
                <div className='flex justify-between'>
                  <p className='base-paragraph-1 text-[--foreground-muted]'>{t('courseStart&EndDate')}</p>

                  <p className='base-paragraph-2 text-[--foreground-default]'>
                    {item?.valid_from && item?.valid_until
                      ? `${format(toDate(item.valid_from) ?? 0, 'dd.MM.yyyy')} - ${format(
                          toDate(item.valid_until) ?? 0,
                          'dd.MM.yyyy',
                        )}`
                      : '-'}
                  </p>
                </div>
              ) : (
                <div className='flex justify-between'>
                  <p className='base-paragraph-1 text-[--foreground-muted]'>{t('rejectedDate')}</p>

                  <p className='base-paragraph-2 text-[--foreground-default]'>
                    {item?.rejected_date ? format(toDate(item.rejected_date) ?? 0, 'dd.MM.yyyy') : '-'}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
