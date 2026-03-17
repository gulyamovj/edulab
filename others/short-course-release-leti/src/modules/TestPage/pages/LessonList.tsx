import { useState } from 'react'
import { Controller, useFieldArray, useFormContext } from 'react-hook-form'
import { Button, ButtonIcon, InputField } from '@/new_components'
import { Trash } from 'iconsax-react'
import { CourseCreateFormType } from '@/modules/CourseCreate/constants/type'

type LessonListProps = {
  chapterIndex: number
}

export default function LessonList({ chapterIndex }: LessonListProps) {
  const { control } = useFormContext<CourseCreateFormType>()
  const {
    fields: lessonFields,
    append: appendLesson,
    remove: removeLesson,
  } = useFieldArray({
    control,
    name: `chapters.${chapterIndex}.topics`,
  })

  const [newLessonTitle, setNewLessonTitle] = useState('')

  const handleCreateLesson = () => {
    if (!newLessonTitle.trim()) return
    appendLesson({ title: newLessonTitle, steps: [] })
    setNewLessonTitle('')
  }

  return (
    <div className='lessons-info flex flex-col gap-[--space-x4]'>
      <div className='flex items-center justify-between gap-[--space-x2]'>
        <h2 className='base-headline-1 text-[--foreground-default]'>Lessons</h2>
      </div>

      <div className='lessons-list flex flex-col gap-[--space-x3]'>
        {lessonFields.map((lesson, lessonIndex) => (
          <div key={lesson.id} className='flex items-start gap-[--space-x3]'>
            <div className='flex-grow'>
              <Controller
                control={control}
                name={`chapters.${chapterIndex}.topics.${lessonIndex}.title`}
                render={({ field }) => (
                  <InputField {...field} size='lg' bordered label={`Lesson ${chapterIndex + 1}.${lessonIndex + 1}`} />
                )}
              />
            </div>
            <div className='flex shrink-0 items-center justify-end gap-[--space-x3]'>
              <Button size='lg' variant='outline-neutral'>
                Go to lesson
              </Button>

              <ButtonIcon
                variant='secondary-neutral'
                icon={<Trash />}
                size='lg'
                onClick={() => removeLesson(lessonIndex)}
              />
            </div>
          </div>
        ))}

        <div className='flex items-start gap-[--space-x3] pt-[--space-x4]'>
          <div className='flex-grow'>
            <InputField
              value={newLessonTitle}
              onChange={(v) => setNewLessonTitle(String(v))}
              size='lg'
              bordered
              label='Title'
            />
          </div>
          <div className='flex shrink-0 items-center justify-end gap-[--space-x3]'>
            <Button size='lg' variant='secondary-accent' block onClick={handleCreateLesson}>
              Create lesson
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
