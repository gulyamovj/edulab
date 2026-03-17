import i18n from '@src/lib/i18n/i18-next'

export const formatDaysLeft = (value?: number | null): string => {
  if (value === null) return '\u221E'
  if (value === undefined) return '-'

  const days = Math.floor(value)

  if (days < 0) return i18n.t('expired')
  if (days === 0) return i18n.t('expiredToday')

  return `${days} ${i18n.t('left')}`
}
