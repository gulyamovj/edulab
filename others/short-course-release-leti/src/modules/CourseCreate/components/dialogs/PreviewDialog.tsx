import { useTranslation } from 'react-i18next'
import { PlayCircle } from 'iconsax-react'
import {
  Button,
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  FunctionButton,
  VideoPlayer,
} from '@new_components'
import { DialogClose } from '@radix-ui/react-dialog'

export default function PreviewDialog({ url }: { url: string }) {
  const { t } = useTranslation()

  return (
    <Dialog size='3xl'>
      <DialogTrigger asChild>
        <FunctionButton
          className='absolute left-[--space-x3] top-[--space-x3] z-[2] text-[--static-white] hover:text-[--static-white]'
          leftContent={<PlayCircle variant='Bold' />}
          variant='secondary'
        >
          {t('playPreview')}
        </FunctionButton>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Preview</DialogTitle>
        </DialogHeader>
        <VideoPlayer src={url} />
        {/*<ReactPlayer controls volume={0} playing url={url} width='100%' height='100%' />*/}
        <DialogFooter>
          <DialogClose asChild>
            <Button variant='ghost-neutral'>{t('cancel')}</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
