import { InputField } from '@new_components'
import { Controller, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

export default function ChatCourseSearch() {
  const { t } = useTranslation()
  const { control } = useForm()
  return (
    <Controller
      control={control}
      name='search_course'
      render={({ field }) => <InputField {...field} size='md' bordered placeholder={t('search')} />}
    />
  )
}
