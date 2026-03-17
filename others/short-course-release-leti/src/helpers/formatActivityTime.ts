import i18n from '@src/lib/i18n/i18-next'
import {
  // differenceInDays,
  differenceInHours,
  differenceInMinutes,
  // differenceInMonths,
  // differenceInYears,
  fromUnixTime,
  isValid,
} from 'date-fns'
import { definitions } from '@schema'

type ActivityValue = number | null | definitions['ActivityLabelValueDTO'] | undefined

export const formatActivityTime = (value?: ActivityValue): string => {
  if (!value) return '-'

  if (typeof value === 'object') {
    const type = (value.type || '').toUpperCase()
    const count = Math.max(0, Number(value.value) || 0)
    if (count < 1 || type === 'SECOND') return i18n.t('timeAgoJustNow')

    if (type === 'MINUTE') return i18n.t(count === 1 ? 'timeAgoMinute' : 'timeAgoMinutes', { count })
    if (type === 'HOUR') return i18n.t(count === 1 ? 'timeAgoHour' : 'timeAgoHours', { count })
    if (type === 'DAY') return i18n.t(count === 1 ? 'timeAgoDay' : 'timeAgoDays', { count })
    if (type === 'WEEK') return i18n.t(count === 1 ? 'timeAgoWeek' : 'timeAgoWeeks', { count })
    if (type === 'MONTH') return i18n.t(count === 1 ? 'timeAgoMonth' : 'timeAgoMonths', { count })
    if (type === 'YEAR') return i18n.t(count === 1 ? 'timeAgoYear' : 'timeAgoYears', { count })

    return '-'
  }

  const date = value < 1_000_000_000_000 ? fromUnixTime(value) : new Date(value)
  if (!isValid(date)) return '-'

  const now = new Date()

  const minutes = Math.max(0, differenceInMinutes(now, date))
  if (minutes < 1) return i18n.t('timeAgoJustNow')
  if (minutes < 60) return i18n.t(minutes === 1 ? 'timeAgoMinute' : 'timeAgoMinutes', { count: minutes })

  const hours = Math.max(0, differenceInHours(now, date))
  if (hours < 24) {
    const hourCount = Math.max(1, hours)
    return i18n.t(hourCount === 1 ? 'timeAgoHour' : 'timeAgoHours', { count: hourCount })
  }

  // const days = Math.max(0, differenceInDays(now, date))
  // if (days < 30) {
  //   const dayCount = Math.max(1, days)
  //   return i18n.t(dayCount === 1 ? 'timeAgoDay' : 'timeAgoDays', { count: dayCount })
  // }

  // const months = Math.max(0, differenceInMonths(now, date))
  // if (months < 12) {
  //   const monthCount = Math.max(1, months)
  //   return i18n.t(monthCount === 1 ? 'timeAgoMonth' : 'timeAgoMonths', { count: monthCount })
  // }

  // const years = Math.max(0, differenceInYears(now, date))
  // const yearCount = Math.max(1, years)
  // return i18n.t(yearCount === 1 ? 'timeAgoYear' : 'timeAgoYears', { count: yearCount })

  const hourCount = Math.max(1, hours)
  return i18n.t(hourCount === 1 ? 'timeAgoHour' : 'timeAgoHours', { count: hourCount })
}
