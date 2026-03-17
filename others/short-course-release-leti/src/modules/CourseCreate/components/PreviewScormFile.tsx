import { Button } from '@/new_components'
import { getRouteApi, useRouter } from '@tanstack/react-router'
import { ArrowLeft } from 'iconsax-react'
import { useTranslation } from 'react-i18next'

// CHANGED: Updated route path to reflect new PublicLayout hierarchy
const route = getRouteApi('/authorizedLayout/teacherLayout/course/create/$id/createdCourseLayout/scorm')

export default function PreviewScormFile() {
  const { t } = useTranslation()
  const data = route.useLoaderData()
  const { history } = useRouter()

  return (
    // <div style={{ height: `calc(100vh - ${contentOffset}px)` }} className='___scorm w-full'>
    <div style={{ height: `calc(100vh - ${0}px)` }} className='___scorm absolute w-full'>
      <iframe name='scorm' width='100%' height='100%' src={data?.xapi_course_url} />
      <div className='floating__panel fixed left-[20px] top-[calc(var(--header-height)+20px)] z-[15] inline-flex w-fit items-center rounded-full bg-[--neutral-container-default]'>
        <Button
          variant='primary-accent'
          leftContent={<ArrowLeft />}
          className='rounded-full'
          size='md'
          onClick={() => history.back()}
        >
          {t('back')}
        </Button>
      </div>
    </div>
  )
}
