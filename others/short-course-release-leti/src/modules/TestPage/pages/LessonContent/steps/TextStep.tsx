import { Button } from '@new_components'
import { StepComponentProps } from '../types'
import { Controller, useForm } from 'react-hook-form'
import { SimpleEditor } from '@/new_components/core/TipTap'

type FormFields = {
  text: string
}

export function TextStep({ onRemove, stepId, stepNumber }: StepComponentProps) {
  const { control } = useForm<FormFields>()
  return (
    <div className='step__wrapper flex flex-col gap-[--space-x6]'>
      <div className='step__header flex items-center justify-between gap-[--space-x4] border-t border-[--border-muted] pt-[--space-x5]'>
        <h3 className='base-title-2 text-[--foreground-default]'>Step&nbsp;{stepNumber}: Text</h3>
        <div className='flex items-center'>
          <Button size='md' variant='outline-error' onClick={() => onRemove(stepId)}>
            Delete step
          </Button>
        </div>
      </div>
      <div className='step__content flex flex-col gap-[--space-x6]'>
        <Controller
          control={control}
          name='text'
          render={({ field }) => <SimpleEditor {...field} size='lg' label='Text' editorMinHeight={320} />}
        />
      </div>
    </div>
  )
}
