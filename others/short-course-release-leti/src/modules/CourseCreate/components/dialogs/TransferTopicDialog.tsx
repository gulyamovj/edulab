import { Target } from '@/hooks'
import { CourseCreateCtx } from '@/layouts/Root/layouts/Authorized/layouts/Teacher/layouts/CourseCreate/pages/CreatedCourseLayoutPage'
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  SingleSelectField,
} from '@/new_components'
import { useContext, useMemo } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useSyncExternalStore } from 'use-sync-external-store/shim'
import { ChapterType, TopicType } from '../../constants/type'
import { courseApi, courseInfoQuery } from '@/modules/Course/api'
import { queryClient } from '@/utils'
import { toast } from 'sonner'

type Props = {
  signal: Target<{ state: boolean; topic: TopicType | null; chapter: ChapterType | null }>
}

type FormFields = {
  new_chapter_id: {
    label: string
    value: number
  } | null
}

export default function TransferTopicDialog({ signal }: Props) {
  const { t } = useTranslation()
  const { control, reset, handleSubmit } = useForm<FormFields>({
    defaultValues: { new_chapter_id: null },
  })

  const { state, topic: topicData, chapter: chapterData } = useSyncExternalStore(signal.pureSubscribe, signal.getValue)

  const ctx = useContext(CourseCreateCtx)
  const courseId = ctx.id
  const courseInfoData = ctx.courseInfoData
  const chapters = courseInfoData?.chapters ?? []

  const chapterOptions = useMemo(
    () =>
      chapters
        .filter((chapter) => chapter.id !== chapterData?.chapter_id)
        .map((chapter) => ({
          label: chapter.title ?? '',
          value: chapter.id ?? 0,
        })),
    [chapters, chapterData?.chapter_id],
  )

  async function onSubmit(data: FormFields) {
    await courseApi('transfer/topic', 'put', {
      data: {
        topic_id: topicData?.topic_id,
        new_chapter_id: data.new_chapter_id?.value,
      },
    })
      .then(async () => {
        await queryClient.invalidateQueries({
          queryKey: courseInfoQuery({ id: courseId }).queryKey,
        })
        onClose()
        toast.success(
          <div className='flex flex-col'>
            <span className='base-headline-2'>{t('topicTransferredSuccessfully')}</span>
            <span className='base-footnote'>{t('transferTopicDesc')}</span>
          </div>,
          {
            position: 'top-right',
            richColors: true,
          },
        )
      })
      .catch((error) => {
        toast.error(error.message ?? t('error'), {
          position: 'top-right',
          richColors: true,
        })
      })
  }

  function onClose() {
    reset({ new_chapter_id: null })
    signal((draft) => {
      draft.state = false
      draft.chapter = null
      draft.topic = null
    })
  }

  return (
    <Dialog size='lg' open={state}>
      <DialogContent closeButton={false}>
        <DialogHeader>
          <DialogTitle>{t('transferTopic')}</DialogTitle>
          <DialogDescription>{t('transferTopicDesc')}</DialogDescription>
        </DialogHeader>
        <div className='flex flex-col'>
          <Controller
            control={control}
            name='new_chapter_id'
            render={({ field }) => (
              <SingleSelectField {...field} size='lg' placeholder={t('chooseChapter')} options={chapterOptions} />
            )}
          />
        </div>
        <DialogFooter className='gap-[--space-x3] sm:justify-normal'>
          <Button variant='secondary-neutral' className='grow' size='lg' onClick={onClose}>
            {t('cancel')}
          </Button>
          <Button variant='primary-accent' className='grow' size='lg' onClick={handleSubmit(onSubmit)}>
            {t('transfer')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
