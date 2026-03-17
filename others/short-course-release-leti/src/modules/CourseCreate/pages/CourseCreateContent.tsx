import { SignalConsumer } from '@/components'
import { useSignal } from '@/hooks'
import { CourseCreateCtx } from '@/layouts/Root/layouts/Authorized/layouts/Teacher/layouts/CourseCreate/pages/CreatedCourseLayoutPage'
import { definitions } from '@/types/schema'
import { cn, handleUploadFile } from '@/utils'
import { Button, Loader } from '@src/new_components'
import { CloseCircle, TickCircle } from 'iconsax-react'
import { pathOr } from 'ramda'
import { useContext, useEffect } from 'react'
import { toast } from 'sonner'

export default function CourseCreateContent() {
  const { courseInfoData } = useContext(CourseCreateCtx)
  const uploadFileSignal = useSignal<{
    status: 'success' | 'failed' | 'uploading'
    file: definitions['MediaDTO'] | null
  }>({
    status: 'success',
    file: null,
  })

  useEffect(() => {
    if (courseInfoData?.file) {
      uploadFileSignal((draft) => {
        draft.file = courseInfoData.file || null
      })
    }
  }, [courseInfoData])

  function handleUpload() {
    const imgEl = document.createElement('input')
    imgEl.type = 'file'
    imgEl.accept = 'application/zip, application/x-rar-compressed'
    imgEl.onchange = async (e) => {
      uploadFileSignal((draft) => {
        draft.status = 'uploading'
      })
      const files = (e.target as HTMLInputElement)?.files
      if (!files || files.length === 0) return

      const file = files[0]

      try {
        const res = await handleUploadFile([file])
        if (res?.data && res?.data?.data) {
          uploadFileSignal((draft) => {
            draft.file = res.data.data[0]
            draft.status = 'success'
          })
        }
      } catch (error) {
        toast.error(pathOr('Error', ['data', 'message'], error), {
          position: 'top-right',
          richColors: true,
        })
        uploadFileSignal((draft) => {
          draft.status = 'failed'
        })
      }
    }
    imgEl.click()
  }

  return (
    <>
      <div className='page__title flex flex-col pb-[--space-x4] pt-[--space-x8]'>
        <div className='container-720'>
          <h1 className='base-accent-title-2 text-[--foreground-default]'>Course content</h1>
        </div>
      </div>

      <div className='page__content pb-[80px]'>
        <div className='container-720'>
          <div className='flex flex-col gap-[--space-x6] py-[--space-x2-5]'>
            <div className='rounded-xl bg-[--background-surface-3] px-[--space-x5] py-[--space-x4]'>
              <p className='base-headline-2 text-[--foreground-default]'>
                📦 This course is powered by an imported xAPI package. Chapters and lessons cannot be edited manually.
              </p>
            </div>
            <SignalConsumer signal={uploadFileSignal}>
              {({ value: { file, status } }) => (
                <div className='flex items-center gap-[--space-x2] rounded-xl bg-[--accent-container-soft] p-[--space-x3]'>
                  <div className='flex flex-1 items-center gap-[--space-x3]'>
                    <span className='icon text-[--success-default] [&_svg]:size-[--size-24]'>
                      {status === 'uploading' && <Loader size='sm' variant='primary' />}
                      {status === 'success' && <TickCircle variant='Bold' />}
                      {status === 'failed' && <CloseCircle variant='Bold' />}
                    </span>
                    <div className='flex flex-1 flex-col items-start gap-[--space-1]'>
                      <span className='base-paragraph-2 text-[--foreground-default]'>{file?.original_name ?? ''}</span>
                      <span
                        className={cn(
                          'base-caption-1',
                          status === 'failed' && 'text-[--error-default]',
                          status === 'success' && 'text-[--success-default]',
                          status === 'uploading' && 'text-[--foreground-muted]',
                        )}
                      >
                        {status === 'uploading' && 'Uploading...'}
                        {status === 'success' && (file?.file_size_str ?? '0 bytes')}
                        {status === 'failed' && 'Failed!'}
                      </span>
                    </div>
                  </div>
                  <div className='flex shrink-0 items-center gap-[--space-x2]'>
                    <Button variant='secondary-neutral' onClick={handleUpload}>
                      Replace package
                    </Button>
                  </div>
                </div>
              )}
            </SignalConsumer>
          </div>
        </div>
      </div>
    </>
  )
}
