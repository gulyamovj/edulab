// hooks/useCourseOverview.ts
import { useEffect } from 'react'
import { useSignal } from '@hooks'
import { courseApi } from '@modules/Course/api'
import { enrollmentApi } from '@modules/Enrollment/api'
import { toast } from 'sonner'
import { pathOr } from 'ramda'
import { useTranslation } from 'react-i18next'
import { useNavigate } from '@tanstack/react-router'
import { Data } from '@helpers/httpClient'
import { definitions } from '@schema'

export function useCourseOverview(courseId: string) {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const enrollmentLoading = useSignal(false)
  const enrollmentStatus = useSignal<{ status: definitions['EnrollmentCheckStatusDTO']['status'] | null }>({
    status: null,
  })
  const courseDetails = useSignal<Data<definitions['CourseFullInfoView'] | null>>({
    data: null,
    status: 'idle',
    isFetching: false,
    isLoading: false,
    isIdle: true,
    error: null,
  })

  let ignore = false

  const loadData = async () => {
    try {
      enrollmentLoading.value = true

      const { data: enrolled } = await enrollmentApi('check', 'get', {
        queryParams: { course_id: courseId },
      })
      if (!ignore) {
        enrollmentStatus((draft) => {
          draft.status = enrolled.status
        })
      }

      courseDetails((draft) => {
        draft.status = 'loading'
        draft.isLoading = true
        draft.isFetching = true
        draft.isIdle = false
      })

      const { data } = await courseApi('{id}', 'get', {
        pathParams: { id: courseId },
      })

      if (!ignore) {
        courseDetails((draft) => {
          draft.status = 'idle'
          draft.data = data
          draft.isLoading = false
          draft.isFetching = false
          draft.isIdle = true
        })
      }
    } catch (error) {
      if (!ignore) {
        toast.error(pathOr(t('error'), ['data', 'message'], error), {
          position: 'top-right',
        })

        courseDetails((draft) => {
          draft.status = 'idle'
          draft.error = error
        })
      }
    } finally {
      if (!ignore) enrollmentLoading.value = false
    }
  }

  useEffect(() => {
    loadData()
    return () => {
      ignore = true
    }
  }, [courseId])

  const onEnroll = async () => {
    enrollmentLoading.value = true

    try {
      const isFreeCourse = !courseDetails.getValue().data?.price
      const res = await enrollmentApi('', 'post', {
        data: { course_id: courseId },
      })

      loadData()

      toast.success(
        t(isFreeCourse || res?.data?.status === 'ACTIVE' ? 'enrollmentSuccess' : 'requestSentSuccessfully'),
        {
          position: 'top-right',
          richColors: true,
        },
      )

      if (res && res?.data?.status === 'ACTIVE') {
        navigate({ to: '/learner/course-details/$id', params: { id: courseId } })
      }
    } catch (error) {
      toast.error(pathOr(t('error'), ['data', 'message'], error), {
        position: 'top-right',
        richColors: true,
      })
    } finally {
      enrollmentLoading.value = false
    }
  }

  return {
    enrollmentLoading,
    enrollmentStatus,
    courseDetails,
    onEnroll,
  }
}
