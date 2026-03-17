import { useTranslation } from 'react-i18next'
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@new_components'
import { useState } from 'react'

export default function RequestSendDialog({ isLoading, onEnroll }: { isLoading: boolean; onEnroll: () => void }) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)

  return (
    <Dialog size='lg' open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button disabled={isLoading} variant='primary-accent' size='lg'>
          {t('enrollInThisCourse')}
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle className='mr-[--space-x4]'>{t('confirmEnrollmentRequest')}</DialogTitle>

          <DialogDescription>
            <p className='base-paragraph-1 text-left text-[--foreground-soft]'>
              {t('confirmEnrollmentRequestDescription')}
            </p>
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button
            variant='outline-neutral'
            size='md'
            onClick={() => {
              setOpen(!open)
            }}
          >
            {t('close')}
          </Button>

          <Button
            variant='primary-accent'
            size='md'
            onClick={() => {
              setOpen(!open)
              onEnroll()
            }}
          >
            {t('sendRequest')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
