import { AppStoreButton, GooglePlayButton, MobileApplication } from '@/assets/images'
import { useTranslation } from 'react-i18next'

export function MobileApplications() {
  const { t } = useTranslation()
  return (
    <div className='card rounded-lg bg-[--background-surface-1] px-[--space-x4] pb-[--space-x4] pt-[--space-x8]'>
      <div className='card__wrapper flex flex-col gap-[--space-x6]'>
        <div className='card__top'>
          <div className='thumbnail mx-auto w-full max-w-[192px]'>
            <img className='h-full w-full object-cover' src={MobileApplication} alt='Application image' />
          </div>
        </div>
        <div className='card__middle'>
          <div className='flex flex-col gap-[--space-x2] text-balance text-center'>
            <h2 className='base-title-2 text-[--foreground-default]'>{t('mobileAppsBlockTitle')}</h2>
            <p className='base-paragraph-1 text-[--foreground-soft]'>{t('mobileAppsBlockDesc')}</p>
          </div>
        </div>
        <div className='card__bottom'>
          <div className='mx-auto flex w-full max-w-[400px] flex-col gap-[--space-x2]'>
            <p className='base-paragraph-1 text-center text-[--foreground-soft]'>{t('downloadApp')}</p>
            <div className='grid grid-cols-2 gap-[--space-x2]'>
              <a href='#' target='_blank' rel='noopener noreferrer'>
                <img className='h-full w-full object-fill' src={GooglePlayButton} alt='Google Play' />
              </a>
              <a href='#' target='_blank' rel='noopener noreferrer'>
                <img className='h-full w-full object-fill' src={AppStoreButton} alt='App Store' />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
