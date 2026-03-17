import { Button, FileType, FileUpload, InputField } from '@new_components'
import { StepComponentProps } from '../types'
import { Controller, useForm } from 'react-hook-form'
import { definitions } from '@/types/schema'
import { useState } from 'react'

type FormFields = {
  video_files: definitions['MediaDTO'] | null
  step_title: string
}
export function VideoStep({
  onRemove,
  stepId,
  stepNumber,
}: StepComponentProps) {
  const { control } = useForm<FormFields>({
    defaultValues: {
      video_files: null,
    },
  })

  const [videoFiles, setVideoFiles] = useState<FileType[]>([])

  return (
    <div className='step__wrapper flex flex-col gap-[--space-x6]'>
      <div className='step__header flex items-center justify-between gap-[--space-x4] border-t border-[--border-muted] pt-[--space-x5]'>
        <h3 className='base-title-2 text-[--foreground-default]'>
          Step&nbsp;{stepNumber}: Video
        </h3>
        <div className='flex items-center'>
          <Button variant='outline-error' onClick={() => onRemove(stepId)}>
            Delete step
          </Button>
        </div>
      </div>
      <div className='step__content flex flex-col gap-[--space-x6]'>
        <Controller
          control={control}
          name='step_title'
          render={({ field }) => (
            <InputField
              {...field}
              size='lg'
              bordered
              label='Add title'
              placeholder='Add title'
            />
          )}
        />
        <Controller
          control={control}
          name='video_files'
          render={({ field }) => (
            <FileUpload
              {...field}
              single
              value={videoFiles}
              onChange={setVideoFiles}
              label='Upload video'
              size='lg'
            />
          )}
        />
      </div>
    </div>
  )
}
