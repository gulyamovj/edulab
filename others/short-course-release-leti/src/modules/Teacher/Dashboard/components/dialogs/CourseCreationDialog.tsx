import { useTranslation } from 'react-i18next'
import { Layer, Import } from 'iconsax-react'
import { Plus } from 'lucide-react'
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTrigger,
  Link,
} from '@new_components'
import { DialogClose } from '@radix-ui/react-dialog'

export default function CourseCreationDialog() {
  const { t } = useTranslation()

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size='lg' variant='primary-accent' leftContent={<Plus />}>
          {t('newCourse')}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogDescription>{t('courseCreation')}</DialogDescription>
        </DialogHeader>
        <div className='flex gap-[--space-x3]'>
          <Link className='flex flex-1 flex-col items-center justify-center gap-2 rounded-xl border-2 border-[--border-muted] p-[--space-x5]'>
            <div className='text-[--foreground-default]'>
              <Layer size='32' />
            </div>
            <h4 className='base-footnote text-center text-[--foreground-default]'>New course</h4>
            <p className='base-footnote text-center text-[--foreground-soft]'>
              Build a course from scratch: create lessons, steps, and full descriptions.
            </p>
          </Link>

          <Link className='flex flex-1 flex-col items-center justify-center gap-2 rounded-xl border-2 border-[--border-muted] p-[--space-x5]'>
            <div className='text-[--foreground-default]'>
              <Import size='32' />
            </div>
            <h4 className='base-footnote text-center text-[--foreground-default]'>Import xAPI</h4>
            <p className='base-footnote text-center text-[--foreground-soft]'>
              Upload an existing course using an xAPI package.
            </p>
          </Link>

          {/* <Link className='flex flex-1 flex-col items-center justify-center gap-2 rounded-xl border-2 border-[--border-muted] p-[--space-x5]'>
            <div className='text-[--foreground-default]'>
              <Import size='32' />
            </div>
            <h4 className='base-footnote text-center text-[--foreground-default]'>Import SCORM</h4>
            <p className='base-footnote text-center text-[--foreground-soft]'>
              Upload an existing course using an SCORM package.
            </p>
          </Link> */}
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant='ghost-neutral'>{t('cancel')}</Button>
          </DialogClose>
          <Button variant='primary-accent'>{t('create')}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
