import {
  Button,
  ButtonIcon,
  InputField,
  TextareaField,
} from '@new_components'
import { Plus } from 'lucide-react'
import { Controller, useFieldArray, useForm } from 'react-hook-form'
import LessonList from './LessonList'
import { useEffect, useRef } from 'react'
import { Trash } from 'iconsax-react'

export type FormFields = {
  chapters: {
    chapter_title: string
    chapter_description: string
    lessons: {
      lesson_title: string
    }[]
  }[]
}

export function TestCourseCreation() {
  const { control, handleSubmit } = useForm<FormFields>({
    defaultValues: {
      chapters: [
        {
          chapter_title: '',
          chapter_description: '',
          lessons: [],
        },
      ],
    },
  })

  const {
    fields: chapterFields,
    append: appendChapter,
    remove: removeChapter,
  } = useFieldArray({
    control,
    name: 'chapters',
  })

  const handleRemoveChapter = (index: number) => {
    if (chapterFields.length > 1) {
      removeChapter(index)
    }
  }

  const chapterRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (chapterFields.length > 0) {
      const lastIndex = chapterFields.length - 1
      const lastRef = chapterRefs.current[lastIndex]
      if (lastRef) {
        lastRef.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      }
    }
  }, [chapterFields.length])

  function onSubmit(data: FormFields) {
    console.log(data)
  }

  return (
    <div className='container-720'>
      <div className='page-title flex flex-col pb-[--space-x4] pt-[--space-x8]'>
        <h1 className='base-accent-title-2 text-[--foreground-default]'>
          Curriculum
        </h1>
      </div>

      <div className='page-content flex flex-col'>
        {chapterFields.map((chapter, chapterIndex) => (
          <div
            key={chapter.id}
            ref={(el) => (chapterRefs.current[chapterIndex] = el)}
            className='flex flex-col py-[--space-x2-5]'
          >
            <div className='flex flex-col gap-[--space-x6] rounded-lg border-2 border-[--border-muted] bg-[--background-surface-1] px-[--space-x5] pb-[--space-x8] pt-[--space-x5]'>
              <div className='chapter-info flex flex-col gap-[--space-x3]'>
                <div className='flex items-center justify-between gap-[--space-x2]'>
                  <h2 className='base-headline-1 text-[--foreground-default]'>
                    Chapter - {chapterIndex + 1}
                  </h2>
                  {chapterFields.length > 1 && (
                    <ButtonIcon
                      variant='secondary-neutral'
                      icon={<Trash />}
                      size='md'
                      onClick={() => handleRemoveChapter(chapterIndex)}
                    />
                  )}
                </div>

                <Controller
                  control={control}
                  name={`chapters.${chapterIndex}.chapter_title`}
                  render={({ field }) => (
                    <InputField
                      {...field}
                      size='lg'
                      bordered
                      label='Title'
                    />
                  )}
                />

                <Controller
                  control={control}
                  name={`chapters.${chapterIndex}.chapter_description`}
                  render={({ field }) => (
                    <TextareaField
                      {...field}
                      size='lg'
                      label='Description'
                    />
                  )}
                />
              </div>

              <LessonList chapterIndex={chapterIndex} />
            </div>
          </div>
        ))}

        <div className='flex gap-[--space-x2] pb-[--space-x10] pt-[--space-x2-5]'>
          <Button
            leftContent={<Plus />}
            size='lg'
            variant='outline-accent'
            onClick={() =>
              appendChapter({
                chapter_title: '',
                chapter_description: '',
                lessons: [],
              })
            }
          >
            Add chapter
          </Button>
          <Button
            size='lg'
            variant='secondary-accent'
            type='submit'
            onClick={handleSubmit(onSubmit)}
          >
            Submit
          </Button>
        </div>
      </div>
    </div>
  )
}
