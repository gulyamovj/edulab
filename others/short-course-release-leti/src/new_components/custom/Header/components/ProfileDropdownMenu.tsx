import {
  AvatarText,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  Link,
} from '@new_components'
import { ChevronDownLinear } from '@src/assets/icons'
import { useTranslation } from 'react-i18next'
import { useTheme, useThemeUpdater } from '@src/context/ThemeContext'
import { useNavigate } from '@tanstack/react-router'
import { useAuth, useAuthUpdater } from '@src/context/AuthProvider'
import { SignalConsumer } from '@src/components'
import { propOr } from 'ramda'
import { userApi } from '@src/modules/User/api'
import { LOCALE } from '@constants/locales'
import { useAuthorize } from '@hooks'
import { queryClient } from '@src/utils'
import { Check } from 'lucide-react'

export default function ProfileDropdownMenu() {
  const {
    t,
    i18n: { changeLanguage, language },
  } = useTranslation()
  const setTheme = useThemeUpdater()
  const themeSignal = useTheme()
  const setUserInfo = useAuthUpdater()
  const userInfo = useAuth()
  const navigate = useNavigate()
  const { amI } = useAuthorize()

  const LANG_CONFIG = {
    [LOCALE.en]: {
      label: t('english'),
    },
    [LOCALE.uz]: {
      label: t('uzbek'),
    },
    //[LOCALE.ru]: {
    //  label: t('russian'),
    //},
  } as const

  const THEME_CONFIG = {
    light: {
      label: t('light'),
    },
    dark: {
      label: t('dark'),
    },
  } as const

  const currentLang = LANG_CONFIG[language as keyof typeof LANG_CONFIG] ?? LANG_CONFIG[LOCALE.en]

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <AvatarText
          loading={!userInfo}
          direction='vertical'
          avatarProps={{
            size: 'lg',
            src: userInfo?.profile_photo?.original_url,
          }}
          badgeProps={{
            size: 'xs',
            variant: 'primary-info',
            content: amI('SUPER_ADMIN') ? propOr('', 'username', userInfo) : propOr('', 'account_type_str', userInfo),
          }}
          size='md'
          name={`${propOr('', 'lastname', userInfo)} ${propOr('', 'firstname', userInfo)}`}
          iconProps={{ icon: ChevronDownLinear, size: 20 }}
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent align='end' className='min-w-[280px]'>
        <DropdownMenuGroup>
          {amI(['ADMIN', 'SUPER_ADMIN']) ? (
            <DropdownMenuItem asChild>
              <Link preload={false} to='/admin/panel/analytics'>
                {t('adminPanel')}
              </Link>
            </DropdownMenuItem>
          ) : null}

          {amI('STUDENT') ? (
            <DropdownMenuItem asChild>
              <Link preload={false} to='/learner/dashboard'>
                {t('myLearning')}
              </Link>
            </DropdownMenuItem>
          ) : null}

          {amI('TEACHER') ? (
            <DropdownMenuItem asChild>
              <Link preload={false} to='/teacher/dashboard'>
                {t('teaching')}
              </Link>
            </DropdownMenuItem>
          ) : null}
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem asChild>
            {amI('TEACHER') ? (
              <Link preload={false} to='/teacher/account'>
                {t('account')}
              </Link>
            ) : (
              <Link preload={false} to='/learner/account'>
                {t('account')}
              </Link>
            )}
          </DropdownMenuItem>

          <DropdownMenuSub>
            <DropdownMenuSubTrigger shortcutTitle={currentLang.label}>
              <span>{t('language')}</span>
            </DropdownMenuSubTrigger>

            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                {Object.entries(LANG_CONFIG).map(([lang, { label }]) => {
                  const isActive = language === lang

                  return (
                    <DropdownMenuItem
                      key={lang}
                      aria-selected={isActive}
                      disabled={isActive}
                      onClick={() => changeLanguage(lang)}
                      className='flex items-center justify-between gap-[--space-x2]'
                    >
                      <div className='flex items-center gap-[--space-x2]'>
                        <span>{label}</span>
                      </div>

                      {isActive && (
                        <span className='icon text-current'>
                          <Check size={20} />
                        </span>
                      )}
                    </DropdownMenuItem>
                  )
                })}
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>

          <DropdownMenuSub>
            <SignalConsumer signal={themeSignal}>
              {({ value }) => {
                const currentTheme = THEME_CONFIG[value as keyof typeof THEME_CONFIG] ?? THEME_CONFIG.light

                return (
                  <>
                    <DropdownMenuSubTrigger shortcutTitle={currentTheme.label}>
                      <span>{t('theme')}</span>
                    </DropdownMenuSubTrigger>

                    <DropdownMenuPortal>
                      <DropdownMenuSubContent>
                        {Object.entries(THEME_CONFIG).map(([theme, { label }]) => {
                          const isActive = value === theme

                          return (
                            <DropdownMenuItem
                              key={theme}
                              aria-selected={isActive}
                              disabled={isActive}
                              onClick={() => {
                                setTheme(theme as 'light' | 'dark')

                                userApi('settings/', 'post', {
                                  data: { theme },
                                })
                              }}
                              className='flex items-center justify-between gap-[--space-x2]'
                            >
                              <span>{label}</span>

                              {isActive && (
                                <span className='icon text-current'>
                                  <Check size={20} />
                                </span>
                              )}
                            </DropdownMenuItem>
                          )
                        })}
                      </DropdownMenuSubContent>
                    </DropdownMenuPortal>
                  </>
                )
              }}
            </SignalConsumer>
          </DropdownMenuSub>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem
            onClick={() => {
              //Order matters!
              localStorage.removeItem('token')
              setUserInfo(null)
              queryClient.clear()
              navigate({ to: '/main' })
            }}
          >
            {t('signOut')}
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
