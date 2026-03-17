import { RadioField } from '@/new_components'
import { Controller, useForm } from 'react-hook-form'

const options = [
  { label: 'True', value: 'TRUE' },
  { label: 'False', value: 'FALSE' },
]

export function TestPage3() {
  const { control } = useForm({
    defaultValues: {
      answer_1: '',
      answer_2: '',
      answer_3: '',
      answer_4: '',
      answer_5: '',
      answer_6: '',
      answer_7: '',
      answer_8: '',
    },
  })

  return (
    <div className='py-[--space-x10]'>
      <div className='container-720'>
        <div className='flex gap-[180px]'>
          <div className='flex flex-col gap-[--space-x8]'>
            <Controller
              name='answer_1'
              control={control}
              render={({ field }) => (
                <RadioField {...field} options={options} size='md' variant='primary' direction='vertical' />
              )}
            />

            <Controller
              name='answer_2'
              control={control}
              render={({ field }) => (
                <RadioField {...field} options={options} size='sm' variant='primary' direction='vertical' />
              )}
            />

            <Controller
              name='answer_3'
              control={control}
              render={({ field }) => (
                <RadioField {...field} options={options} size='md' variant='primary' direction='vertical' disabled />
              )}
            />

            <Controller
              name='answer_4'
              control={control}
              render={({ field }) => (
                <RadioField {...field} options={options} size='sm' variant='primary' direction='vertical' disabled />
              )}
            />
          </div>

          <div className='flex flex-col gap-[--space-x8]'>
            <Controller
              name='answer_5'
              control={control}
              render={({ field }) => (
                <RadioField {...field} options={options} size='md' variant='secondary' direction='vertical' />
              )}
            />

            <Controller
              name='answer_6'
              control={control}
              render={({ field }) => (
                <RadioField {...field} options={options} size='sm' variant='secondary' direction='vertical' />
              )}
            />

            <Controller
              name='answer_7'
              control={control}
              render={({ field }) => (
                <RadioField
                  {...field}
                  options={options}
                  size='md'
                  variant='secondary'
                  direction='vertical'
                  disabled
                />
              )}
            />

            <Controller
              name='answer_8'
              control={control}
              render={({ field }) => (
                <RadioField
                  {...field}
                  options={options}
                  size='sm'
                  variant='secondary'
                  direction='vertical'
                  disabled
                />
              )}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
