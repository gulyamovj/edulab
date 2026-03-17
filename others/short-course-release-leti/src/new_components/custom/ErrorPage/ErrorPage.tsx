import { Illustration2 } from '@src/assets/images/illustrations'
import { LoginHeader } from '../Header'
import { useAuth, useAuthUpdater } from '@src/context/AuthProvider'
import { useEffect } from 'react'
import { Link, getRouteApi } from '@tanstack/react-router'
import { userInfoApi } from '@src/modules/Auth/api'
import i18 from '@lib/i18n/i18-next'
import { themeSignal, toggleTheme } from '@src/context/ThemeContext'
import { clearLocalStorage } from '@helpers/storageToken'
import { Button } from '@/components'

const Route = getRouteApi('/error')

export const ErrorPage = () => {
  const navigate = Route.useNavigate()
  const auth = useAuth()
  const updateAuth = useAuthUpdater()

  useEffect(() => {
    if (auth) {
      navigate({ to: '/', replace: true })
    } else {
      const token = localStorage.getItem('token')
      if (!token) {
        updateAuth(null)
        navigate({ to: '/login', replace: true })
      } else {
        userInfoApi('', 'get', {
          withCredentials: false,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
          .then((res) => {
            if (res?.data) {
              if (i18.resolvedLanguage !== res.data.selected_locale) {
                i18.changeLanguage(res.data.selected_locale)
              }
              if (themeSignal.getValue() !== res.data.selected_theme) {
                toggleTheme(res.data.selected_theme as 'light' | 'dark')
              }
              updateAuth(res.data)
              navigate({ to: '/', replace: true })
            }
          })
          .catch((error) => {
            if (error?.data?.status > 499) {
              updateAuth(null)
              clearLocalStorage()
              throw navigate({ to: '/login', replace: true })
            }
          })
      }
    }
  }, [])

  return (
    <>
      <LoginHeader />
      <main id='error-page'>
        <div className='h-full pb-[--space-x10] pt-[--space-x4]'>
          <div className='container-1200 h-full'>
            <div className='flex h-full flex-col items-center justify-center gap-[--space-x8] text-center'>
              <span className='icon max-w-[162px]'>
                <Illustration2 />
              </span>
              <div className='flex flex-col items-center justify-center gap-[--space-x4] text-center'>
                <h1 className='base-title-2 text-[--foreground-default]'>Connect to the internet</h1>
                <p className='base-text text-[--foreground-default]'>You're offline. Check your connection.</p>
              </div>
              <Button variant='primary-accent' size='lg' asChild>
                <Link to='/' replace={true}>
                  Go to main page
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
