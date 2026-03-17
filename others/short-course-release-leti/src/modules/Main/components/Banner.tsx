import { Button } from '@/new_components'
import placeholder1 from '@assets/images/main/placeholder-1.png'
import placeholder2 from '@assets/images/main/placeholder-2.png'
import placeholder3 from '@assets/images/main/placeholder-3.png'
import avatar from '@assets/images/main/Avatar.png'
import { useTranslation } from 'react-i18next'
import { getRouteApi } from '@tanstack/react-router'

// CHANGED: Updated route path to reflect new PublicLayout hierarchy
const route = getRouteApi('/publicLayout/mainLayout')

export default function Banner() {
  const { t } = useTranslation()
  const navigate = route.useNavigate()

  return (
    <div className='container-1200'>
      <div className='flex gap-[--space-x6]'>
        <div className='__text flex w-full flex-col gap-[--space-x7] rounded-3xl bg-[--background-surface-1] p-[--space-x6] text-center lg:max-w-[572px] lg:text-left'>
          <div className='__top flex flex-col gap-[--space-x2-5]'>
            <h1 className='__hero-title base-accent-title-1 text-[--foreground-default]'>
              {t('learnWithLetiStartYourJourney')}
            </h1>

            <p className='base-title-3 text-[--foreground-default]'>{t('exploreHighQualityCourses')}</p>
          </div>

          <div className='__bottom flex flex-col-reverse items-center gap-[--space-x5] lg:flex-row'>
            <Button
              className='w-full lg:w-auto'
              variant='primary-accent'
              size='lg'
              onClick={() => navigate({ to: '/login' })}
            >
              {t('joinForFree')}
            </Button>

            <div className='flex items-center gap-2'>
              {/* <AvatarGroup>
                <Avatar size='lg' fallback='A B' />
                <Avatar size='lg' fallback='C D' />
                <Avatar size='lg' fallback='E F' />
                <Avatar size='lg' fallback='G H' />
              </AvatarGroup> */}

              <img
                className='h-full max-h-[34px] flex-1 rounded-3xl object-cover object-center'
                src={avatar}
                alt='img'
              />

              <span className='base-footnote text-[--foreground-soft]'>{`11 580 ${t('learners')}`}</span>
            </div>
          </div>
        </div>

        <div className='__images hidden flex-1 gap-[--space-1] lg:flex'>
          <img
            className='w-full max-w-[188px] flex-1 rounded-3xl object-cover object-center'
            src={placeholder1}
            alt='img'
          />

          <img
            className='w-full max-w-[188px] flex-1 rounded-3xl object-cover object-center'
            src={placeholder2}
            alt='img'
          />

          <img
            className='w-full max-w-[188px] flex-1 rounded-3xl object-cover object-center'
            src={placeholder3}
            alt='img'
          />
        </div>
      </div>
    </div>
  )
}
