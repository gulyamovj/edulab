import { InputField } from '@new_components'
import { Controller, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

export default function ChatStudentSearch() {
  const { t } = useTranslation()
  const { control } = useForm()
  return (
    <div className='ChatStudentSearch relative z-[1] px-[--space-x3] py-[--space-x2-5]'>
      <Controller
        control={control}
        name='search_student'
        render={({ field }) => <InputField {...field} size='md' bordered placeholder={t('search')} />}
      />
    </div>
  )
}
