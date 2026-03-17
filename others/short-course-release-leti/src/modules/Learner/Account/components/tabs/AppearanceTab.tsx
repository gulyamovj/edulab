import { useTheme, useThemeUpdater } from '@/context/ThemeContext'
import { userApi } from '@/modules/User/api'
import { BlankButton } from '@/new_components'
import { cn } from '@/utils'
import { useTranslation } from 'react-i18next'
import { useSyncExternalStore } from 'use-sync-external-store/shim'
import { LightThemeImage, DarkThemeImage } from '@/assets/images'
import { TickCircle } from 'iconsax-react'

export function AppearanceTab() {
  const { t } = useTranslation()

  const themeSignal = useTheme()
  const setTheme = useThemeUpdater()

  const theme = useSyncExternalStore(themeSignal.pureSubscribe, themeSignal.getValue)

  return (
    <div className='flex min-h-full flex-col gap-[--space-x5] rounded-lg bg-[--background-surface-1] p-[--space-x5]'>
      <h2 className='base-footnote-caps text-[--foreground-default]'>{t('appearance')}</h2>
      <div className='flex flex-col gap-[--space-x4]'>
        <div className='flex flex-col gap-[--space-x1-5]'>
          <h3 className='base-title-3 text-[--foreground-default]'>{t('theme')}</h3>
          <p className='base-paragraph-2 text-[--foreground-muted]'>{t('appearanceThemeDescription')}</p>
        </div>
        <div className='grid grid-cols-1 gap-[--space-x5] lg:grid-cols-3'>
          <BlankButton
            className='flex flex-col items-start gap-[--space-x2]'
            onClick={() => {
              setTheme('light')
              userApi('settings/', 'post', {
                data: { theme: 'light' },
              })
            }}
          >
            <div
              className={cn(
                'thumbnail relative overflow-hidden rounded-2xl border-2 border-transparent',
                theme === 'light' && 'border-[--accent-default]',
              )}
            >
              <img className='max-h-[168px] min-h-[168px] object-cover' src={LightThemeImage} alt={t('light')} />
              {theme === 'light' && (
                <span className='absolute bottom-[--space-x4] right-[--space-x4] z-[1] shrink-0 text-[--accent-default]'>
                  <TickCircle variant='Bold' size={24} />
                </span>
              )}
            </div>
            <span
              className={cn(
                'custom-paragraph-1 text-[--foreground-muted]',
                theme === 'light' && 'text-[--accent-default]',
              )}
            >
              {t('light')}
            </span>
          </BlankButton>

          <BlankButton
            className='flex flex-col items-start gap-[--space-x2]'
            onClick={() => {
              setTheme('dark')
              userApi('settings/', 'post', {
                data: { theme: 'dark' },
              })
            }}
          >
            <div
              className={cn(
                'thumbnail relative overflow-hidden rounded-2xl border-2 border-transparent',
                theme === 'dark' && 'border-[--accent-default]',
              )}
            >
              <img className='max-h-[168px] min-h-[168px] object-cover' src={DarkThemeImage} alt={t('dark')} />
              {theme === 'dark' && (
                <span className='absolute bottom-[--space-x4] right-[--space-x4] z-[1] shrink-0 text-[--accent-default]'>
                  <TickCircle variant='Bold' size={24} />
                </span>
              )}
            </div>
            <span
              className={cn(
                'custom-paragraph-1 text-[--foreground-muted]',
                theme === 'dark' && 'text-[--accent-default]',
              )}
            >
              {t('dark')}
            </span>
          </BlankButton>
        </div>
      </div>
    </div>
  )
}
