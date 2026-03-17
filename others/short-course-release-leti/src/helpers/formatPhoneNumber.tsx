export const formatPhoneNumber = (phone: string): string => {
  if (!phone) return '—'

  const digits = phone.replace(/\D/g, '')

  if (digits.startsWith('998') && digits.length === 12) {
    return `+${digits.slice(0, 3)} ${digits.slice(3, 5)} ${digits.slice(5, 8)} ${digits.slice(8, 10)} ${digits.slice(
      10,
      12,
    )}`
  }

  return phone
}
