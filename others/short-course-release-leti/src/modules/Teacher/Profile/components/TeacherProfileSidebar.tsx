import { Skeleton, AvatarText, Button } from '@src/new_components'
import { Facebook } from 'iconsax-react'
import { Link2, Twitter } from 'lucide-react'
import { AvatarImagePlaceholder } from '@src/assets/images'
import { useTranslation } from 'react-i18next'
import { cn } from '@src/utils'
import { definitions } from '@schema'

export default function TeacherProfileSidebar({
  data,
  isLoading,
}: {
  data: definitions['TeacherProfileInfoDTO'] | null
  isLoading: boolean
}) {
  const fullname = `${data?.firstname ?? ''} ${data?.lastname ?? ''}`
  const { t } = useTranslation()

  return (
    <div className='col-span-1'>
      <div className='sticky top-[calc(var(--header-height)+24px)] z-20 flex flex-col gap-[--space-x3]'>
        <div className='flex flex-col rounded-xl border-2 border-[--border-muted] bg-[--background-surface-1]'>
          <div className='flex flex-col gap-[--space-x4] p-[--space-x5]'>
            <Skeleton loading={isLoading} className='h-20 w-full rounded-md' />
            <div className={cn(isLoading ? 'sr-only' : 'authors flex items-center justify-between')}>
              <AvatarText
                size='md'
                loading={isLoading}
                direction='vertical'
                name={fullname}
                subtitle='Teacher'
                avatarProps={{
                  size: '2xl',
                  src: data?.profile_pic?.url ?? AvatarImagePlaceholder,
                }}
              />

              <Button size='md' variant='primary-accent'>
                Follow
              </Button>
            </div>
          </div>

          <div className='border-t border-[--border-muted]'>
            <div className='flex justify-between px-[--space-x4] py-[--space-x3]'>
              <Skeleton loading={isLoading} className='h-16 w-full rounded-md' />
              <div className={cn(isLoading ? 'sr-only' : 'flex flex-col gap-1')}>
                <p className='base-caption-1 text-[--foreground-muted]'>{t('students')}</p>
                <h4 className='base-title-2 text-[--foreground-default]'>15K</h4>
              </div>

              <div className={cn(isLoading ? 'sr-only' : 'flex flex-col gap-1')}>
                <p className='base-caption-1 text-[--foreground-muted]'>{t('reviews')}</p>
                <h4 className='base-title-2 text-[--foreground-default]'>{data?.students_count ?? 0}</h4>
              </div>

              <div className={cn(isLoading ? 'sr-only' : 'flex flex-col gap-1')}>
                <p className='base-caption-1 text-[--foreground-muted]'>{t('courses')}</p>
                <h4 className='base-title-2 text-[--foreground-default]'>{data?.courses_count ?? 0}</h4>
              </div>

              <div className={cn(isLoading ? 'sr-only' : 'flex flex-col gap-1')}>
                <p className='base-caption-1 text-[--foreground-muted]'>{t('rating')}</p>
                <h4 className='base-title-2 text-[--foreground-default]'>{data?.rating ?? 0}</h4>
              </div>
            </div>
          </div>
        </div>

        <div className='base-paragraph-2 flex flex-col rounded-xl border-2 border-[--border-muted] bg-[--background-surface-1] text-[--foreground-default]'>
          <div className=' flex items-center justify-center gap-[--space-x3] px-[--space-x4] py-[--space-x3]'>
            <Link2 />
            <p>Website</p>
          </div>

          <div className='border-t border-[--border-muted]'>
            <div className='flex items-center justify-center gap-[--space-x3] px-[--space-x4] py-[--space-x3]'>
              <Twitter />
              <p>Twitter</p>
            </div>
          </div>

          <div className='border-t border-[--border-muted]'>
            <div className='flex items-center justify-center gap-[--space-x3] px-[--space-x4] py-[--space-x3]'>
              <Facebook />
              <p>Facebook</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
