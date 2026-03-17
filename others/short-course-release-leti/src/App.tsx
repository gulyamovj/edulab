import './styles/globals.css'
import { queryClient } from '@utils'
import { Toaster } from 'sonner'
import { RouterProvider } from '@tanstack/react-router'
import { router } from './layouts/Root/routes'
import { AuthProvider, useAuth, useAuthUpdater } from './context/AuthProvider'
import { Loader } from './new_components'

function App() {
  return (
    <>
      <AuthProvider userInfo={null}>
        <Wrapper />
        {/*<ReactQueryDevtools initialIsOpen={false} position='right' />*/}
      </AuthProvider>
      <Toaster />
    </>
  )
}

function Wrapper() {
  const auth = useAuth()
  const updater = useAuthUpdater()

  return (
    <RouterProvider
      router={router}
      context={{ auth, setAuth: updater, queryClient }}
      defaultPreload={false}
      defaultPendingComponent={() => (
        <div className='fixed inset-0 flex items-center justify-center'>
          <Loader size='lg' variant='primary' />
        </div>
      )}
    />
  )
}

export default App
