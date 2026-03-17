import { Button, ButtonIcon, InputField, Loader } from '@/new_components'
import { SingleSelectField, SingleSelectOption } from '@/new_components/core/SelectField/SingleSelectField'
import { SearchNormal1 } from 'iconsax-react'
import { Plus } from 'lucide-react'
import { Controller, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { CoursesTabEmptyState } from './CoursesTabEmptyState'
import CreatedCourseCard from '../CreatedCourseCard'
import { useEffect, useState } from 'react'
import { teacherCoursesQuery } from '@/modules/Teacher/api'
import { useQuery } from '@tanstack/react-query'
import { useSignal } from '@/hooks'
import { definitions } from '@/types/schema'
import { isEmpty } from 'ramda'
import { SignalConsumer } from '@/components'
import { Link } from '@tanstack/react-router'

export enum COURSE_STATUS {
  ALL = 'ALL',
  PUBLISHED = 'PUBLISHED',
  DRAFTS = 'DRAFTS',
  ARCHIVED = 'ARCHIVED',
}

type FormFields = {
  search: string
  course_type: SingleSelectOption<string> | null
}

const courseOptions = [
  { label: 'All', value: 'ALL' },
  { label: 'Published', value: 'PUBLISHED' },
  { label: 'Drafts', value: 'DRAFTS' },
  { label: 'Archived', value: 'ARCHIVED' },
]

export function CoursesTab() {
  const { t } = useTranslation()
  const { control, handleSubmit, setValue } = useForm<FormFields>({
    defaultValues: {
      course_type: { label: 'All', value: 'ALL' },
      search: '',
    },
  })

  const [param, setParam] = useState<{ filter: COURSE_STATUS }>({
    filter: COURSE_STATUS.ALL,
  })
  const { data: coursesData, isLoading, isSuccess } = useQuery(teacherCoursesQuery(param, 0))
  const filteredCoursesSignal = useSignal<{
    loading: boolean
    data: definitions['CourseShortInfoDTO'][]
  }>({
    loading: false,
    data: coursesData ?? [],
  })

  useEffect(() => {
    if (!isLoading && coursesData) {
      filteredCoursesSignal((draft) => {
        draft.data = coursesData
      })
    }
  }, [isSuccess, isLoading, coursesData])

  const onSearchSubmit = (data: { search: string }) => {
    filteredCoursesSignal((draft) => {
      draft.loading = true
    })

    filteredCoursesSignal((draft) => {
      draft.data = coursesData?.filter((item) => item?.title?.toLowerCase()?.includes(data.search.toLowerCase())) || []
      draft.loading = false
    })
  }

  return (
    <div className='flex flex-col gap-[--space-x4]'>
      <div className='tab-content__header flex flex-col gap-[--space-x4] lg:flex-row lg:items-center lg:justify-between'>
        <div className='tab-content__header-left flex w-full flex-grow flex-col justify-start gap-[--space-x3] lg:w-auto lg:flex-row lg:items-center'>
          <div className='min-w-[175px]'>
            <Controller
              control={control}
              name='course_type'
              render={({ field }) => (
                <SingleSelectField
                  {...field}
                  options={courseOptions}
                  size='lg'
                  placeholder='Courses'
                  onChange={(option) => {
                    field.onChange(option)
                    setValue('search', '')
                    setParam({ filter: option?.value as COURSE_STATUS })
                    filteredCoursesSignal((draft) => {
                      draft.data = coursesData || []
                    })
                  }}
                />
              )}
            />
          </div>

          <div className='flex shrink-0 items-center gap-[--space-x2]'>
            <div className='min-w-[200px] flex-grow lg:grow-0'>
              <Controller
                control={control}
                name='search'
                render={({ field }) => (
                  <InputField
                    {...field}
                    size='lg'
                    onChange={(e) => {
                      field.onChange(e)
                      typeof e === 'string' && onSearchSubmit({ search: e })
                    }}
                    placeholder={t('search')}
                  />
                )}
              />
            </div>

            <ButtonIcon
              size='lg'
              variant='secondary-neutral'
              icon={<SearchNormal1 />}
              onClick={handleSubmit(onSearchSubmit)}
            />
          </div>
        </div>

        <div className='tab-content__header-right flex lg:items-center lg:justify-end'>
          <Button className='w-full lg:w-auto' asChild size='lg' variant='primary-accent' leftContent={<Plus />}>
            <Link to='/course/create/info'>{t('newCourse')}</Link>
          </Button>
        </div>
      </div>

      <div className='tab-content__body flex flex-col gap-[--space-x2]'>
        <SignalConsumer signal={filteredCoursesSignal}>
          {({ value: { loading, data } }) =>
            isLoading || loading ? (
              <Loader size='md' variant='primary' />
            ) : data && !isEmpty(data) ? (
              data.map((item) => <CreatedCourseCard key={item.id} course={item} loading={isLoading} />)
            ) : (
              <CoursesTabEmptyState filter={param.filter} />
            )
          }
        </SignalConsumer>
      </div>
    </div>
  )
}
