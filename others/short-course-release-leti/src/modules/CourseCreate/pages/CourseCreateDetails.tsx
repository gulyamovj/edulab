import { AuthorPicker, Button, ButtonIcon, InputField, SkillBox, TextareaField } from '@/new_components'
import { Image, SecuritySafe, VideoOctagon } from 'iconsax-react'
import { useEffect } from 'react'
import { Controller, useFormContext, useWatch } from 'react-hook-form'
import { isEmpty, propOr } from 'ramda'
import { useSignal } from '@hooks'
import { categoryAll } from '@src/modules/Category/api'
import { typesAll } from '@src/modules/Types/api'
import { SignalConsumerWithSelector } from '@src/components'
import { SimpleEditor } from '@/new_components/core/TipTap'
import { staffAllApi } from '@/modules/Staff/api'
import FileUploader from '../components/FileUploader'
import { SingleSelectField, SingleSelectOption } from '@/new_components/core/SelectField/SingleSelectField'
import { X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { CourseCreateFormType } from '../constants/type'

type OptionsSignalType = {
  category: { loading: boolean; options: SingleSelectOption<number>[] }
  authors: {
    loading: boolean
    options: (SingleSelectOption<number> & { src?: string })[]
  }
  co_authors: {
    loading: boolean
    options: (SingleSelectOption<number> & { src?: string })[]
  }
  language: { loading: boolean; options: SingleSelectOption<number>[] }
  skills: { loading: boolean; options: SingleSelectOption<number>[] }
  level: { loading: boolean; options: SingleSelectOption<number>[] }
}

const MAX_WHAT_WILL_LEARN_ITEMS = 3

export function CourseCreateDetails() {
  const { t } = useTranslation()
  const { control, setValue } = useFormContext<CourseCreateFormType>()
  const whatWillLearn = useWatch({ control, name: 'what_will_learn' }) ?? ['']
  const courseThumbnail = useWatch({ control, name: 'course_thumbnail' })
  const coursePreviewVideo = useWatch({ control, name: 'course_preview_video' })

  const appendWhatWillLearn = () => {
    if (whatWillLearn.length >= MAX_WHAT_WILL_LEARN_ITEMS) return
    setValue('what_will_learn', [...whatWillLearn, ''])
  }

  const removeWhatWillLearn = (idx: number) => {
    setValue(
      'what_will_learn',
      whatWillLearn.filter((_, index) => index !== idx),
    )
  }
  // const editorFieldInitialContentSignal = ctx.editorFieldInitialContentSignal!

  const optionsSignal = useSignal<OptionsSignalType>({
    category: { loading: false, options: [] },
    authors: { loading: false, options: [] },
    co_authors: { loading: false, options: [] },
    language: { loading: false, options: [] },
    skills: { loading: false, options: [] },
    level: { loading: false, options: [] },
  })

  // Fetch options for select fields - optimized with Promise.all
  useEffect(() => {
    optionsSignal((draft) => {
      draft.category.loading = true
      draft.authors.loading = true
      draft.co_authors.loading = true
      draft.language.loading = true
      draft.level.loading = true
      draft.skills.loading = true
    })

    Promise.all([
      categoryAll(),
      typesAll({ variable: 'level' }),
      typesAll({ variable: 'language' }),
      typesAll({ variable: 'skills' }),
      staffAllApi(),
    ])
      .then(([categories, levels, languages, skills, staff]) => {
        optionsSignal((draft) => {
          // Categories
          if (categories) {
            draft.category.options = categories.map((item) => ({
              label: propOr('', 'title', item),
              value: item.id!,
            }))
          }
          draft.category.loading = false

          // Levels
          if (levels) {
            draft.level.options = levels as SingleSelectOption<number>[]
          }
          draft.level.loading = false

          // Languages
          if (languages) {
            draft.language.options = languages as SingleSelectOption<number>[]
          }
          draft.language.loading = false

          // Skills
          if (skills) {
            draft.skills.options = skills as SingleSelectOption<number>[]
          }
          draft.skills.loading = false

          // Staff (used for both authors and co_authors)
          if (staff) {
            const staffOptions = staff.map((item) => ({
              label: `${propOr('', 'lastname', item)} ${propOr('', 'firstname', item)}`,
              value: item.user_id!,
              src: item?.profile_pic?.url,
            }))
            draft.authors.options = staffOptions
            draft.co_authors.options = staffOptions
          }
          draft.authors.loading = false
          draft.co_authors.loading = false
        })
      })
      .catch((error) => {
        console.error('Error fetching form options:', error)
        optionsSignal((draft) => {
          draft.category.loading = false
          draft.level.loading = false
          draft.language.loading = false
          draft.skills.loading = false
          draft.authors.loading = false
          draft.co_authors.loading = false
        })
      })
  }, [])

  return (
    <>
      <div className='page__title flex flex-col pb-[--space-x4] pt-[--space-x8]'>
        <div className='container-720'>
          <h1 className='base-accent-title-2 text-[--foreground-default]'>{t('courseInformation')}</h1>
        </div>
      </div>

      <div className='page__content pb-[80px]'>
        <div className='container-720'>
          <div className='flex flex-col gap-[--space-x6]'>
            <div className='flex gap-[--space-x6]'>
              <div className='flex-1'>
                <FileUploader
                  icon={<Image />}
                  maxSize={2}
                  file={courseThumbnail}
                  onChange={(files) => {
                    setValue('course_thumbnail', files && !isEmpty(files) ? files[0] : null)
                  }}
                  accept='image/png,image/jpeg,image/webp'
                  title={t('courseThumbnail')}
                  subtitle={t('jpgPngWebp')}
                  className='h-full min-h-[155px] w-full'
                />
              </div>

              <div className='flex-1'>
                <FileUploader
                  icon={<VideoOctagon />}
                  maxSize={1000}
                  file={coursePreviewVideo}
                  onChange={(files) => {
                    setValue('course_preview_video', files && !isEmpty(files) ? files[0] : null)
                  }}
                  accept='video/mp4,video/quicktime'
                  title='Course preview video'
                  subtitle={t('mp4Mov')}
                  className='h-full min-h-[155px] w-full'
                />
              </div>
            </div>

            <div className=''>
              <Controller
                control={control}
                name='title'
                render={({ field }) => <InputField {...field} size='lg' bordered label={t('addCourseTitle')} />}
              />
            </div>

            <div className=''>
              <SignalConsumerWithSelector signal={optionsSignal} selector={(selection) => selection.category}>
                {({ value: { loading, options } }) => (
                  <Controller
                    control={control}
                    name='category'
                    render={({ field }) => (
                      <SingleSelectField
                        {...field}
                        size='lg'
                        loading={loading}
                        options={options}
                        label={t('category')}
                      />
                    )}
                  />
                )}
              </SignalConsumerWithSelector>
            </div>

            <div className=''>
              <Controller
                control={control}
                name='short_description'
                render={({ field }) => <TextareaField {...field} size='lg' label={t('shortDescription')} />}
              />
            </div>

            <div className=''>
              <div className='flex flex-col gap-[--space-x6] lg:flex-row lg:items-end'>
                <div className='flex-1'>
                  <SignalConsumerWithSelector signal={optionsSignal} selector={(selection) => selection.language}>
                    {({ value: { loading, options } }) => (
                      <Controller
                        control={control}
                        name='language'
                        render={({ field }) => (
                          <SingleSelectField
                            {...field}
                            size='lg'
                            loading={loading}
                            options={options}
                            placeholder={t('language')}
                          />
                        )}
                      />
                    )}
                  </SignalConsumerWithSelector>
                </div>

                <div className='flex-1'>
                  <SignalConsumerWithSelector signal={optionsSignal} selector={(selection) => selection.level}>
                    {({ value: { options, loading } }) => (
                      <Controller
                        control={control}
                        name='level'
                        render={({ field }) => (
                          <SingleSelectField
                            {...field}
                            size='lg'
                            loading={loading}
                            options={options}
                            placeholder={t('level')}
                          />
                        )}
                      />
                    )}
                  </SignalConsumerWithSelector>
                </div>

                <div className='flex-1'>
                  <Controller
                    control={control}
                    name='completion_time'
                    render={({ field }) => (
                      <InputField {...field} placeholder='60' bordered size='lg' label={t('timeToCompleteInMin')} />
                    )}
                  />
                </div>
              </div>
            </div>

            <div className=''>
              <div className='flex flex-col gap-[--space-x3]'>
                <h2 className='base-paragraph-1 text-[--foreground-soft]'>What you'll learn</h2>

                {whatWillLearn.map((item, idx) => (
                  <div key={idx} className='flex flex-1 items-center gap-[--space-x3]'>
                    <Controller
                      control={control}
                      name={`what_will_learn.${idx}`}
                      render={({ field }) => (
                        <InputField
                          {...field}
                          formClassNames='flex-1'
                          bordered
                          className='w-full'
                          size='lg'
                          placeholder='Option'
                        />
                      )}
                    />
                    {!((idx === whatWillLearn.length - 1) && whatWillLearn.length < MAX_WHAT_WILL_LEARN_ITEMS) ? (
                      <ButtonIcon
                        size='lg'
                        variant='ghost-neutral'
                        onClick={() => removeWhatWillLearn(idx)}
                        icon={<X />}
                      />
                    ) : (
                      <Button size='lg' variant='secondary-accent' onClick={appendWhatWillLearn}>
                        {t('add')}
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className=''>
              <SignalConsumerWithSelector signal={optionsSignal} selector={(selection) => selection.skills}>
                {({ value: { loading, options } }) => (
                  <Controller
                    control={control}
                    name='skills'
                    render={({ field }) => (
                      <SkillBox {...field} loading={loading} options={options} label="Skills you'll gain" />
                    )}
                  />
                )}
              </SignalConsumerWithSelector>
            </div>

            <div className=''>
              <Controller
                control={control}
                name='about_course'
                render={({ field }) => <SimpleEditor {...field} size='md' label='About the course' />}
              />
            </div>

            <div className=''>
              <div className='flex items-center gap-[--space-x4] rounded bg-[--accent-container-default] px-[--space-x4] py-[--space-x5]'>
                <span className='icon text-[--accent-default] [&_svg]:size-[--size-24]'>
                  <SecuritySafe variant='Bold' />
                </span>

                <p className='base-subhead text-[--foreground-default]'>
                  All members of the course team must have public profiles. Their profiles also should contain both
                  first and last name, Bio and About section, and an avatar.
                </p>
              </div>
            </div>

            <div className=''>
              <div className='flex flex-col gap-[--space-x2]'>
                <span className='base-headline-2 text-[--foreground-default]'>Authors</span>

                <p className='base-paragraph-2 text-[--foreground-soft]'>
                  Displayed in all the course card, for example, in the catalog and the search. You can choose an
                  organization name instead your full name In the author's profile.
                </p>

                <div className='flex gap-[--space-x3]'>
                  <SignalConsumerWithSelector signal={optionsSignal} selector={(selection) => selection.authors}>
                    {({ value: { loading, options } }) => (
                      <Controller
                        control={control}
                        name='authors'
                        render={({ field }) => <AuthorPicker {...field} loading={loading} options={options} />}
                      />
                    )}
                  </SignalConsumerWithSelector>
                </div>
              </div>
            </div>

            <div className=''>
              <div className='flex flex-col gap-[--space-x2]'>
                <span className='base-headline-2 text-[--foreground-default]'>Co-authors</span>

                <p className='base-paragraph-2 text-[--foreground-soft]'>
                  Displayed in all the course card, for example, in the catalog and the search. You can choose an
                  organization name instead your full name In the author's profile.
                </p>

                <div className='flex gap-[--space-x3]'>
                  <SignalConsumerWithSelector signal={optionsSignal} selector={(selection) => selection.co_authors}>
                    {({ value: { loading, options } }) => (
                      <Controller
                        control={control}
                        name='co_authors'
                        render={({ field }) => <AuthorPicker {...field} loading={loading} options={options} />}
                      />
                    )}
                  </SignalConsumerWithSelector>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
