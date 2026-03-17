import { Loader } from '@new_components'

export function MainPendingComponent() {
  return (
    <div className='flex items-center justify-center pt-10'>
      <Loader size='lg' variant='primary' />
    </div>
  )
}
