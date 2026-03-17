import { Avatar, Button, FileType } from '@new_components'
import { SignalConsumer } from '@components'
import { useTranslation } from 'react-i18next'
import { Fragment, useEffect, useState } from 'react'
import { useSignal } from '@hooks'
import { handleUploadFile } from '@utils'
import { pathOr } from 'ramda'
import { toast } from 'sonner'
import { definitions } from '@schema'
import { useAuth } from '@/context/AuthProvider'

type Props = {
  file?: FileType | null
  onChange: (file: definitions['MediaDTO'][] | null) => void
}

export function AvatarUpload({ file, onChange }: Props) {
  const { t } = useTranslation()
  const uploadLoadingSignal = useSignal(false)
  const [current, setCurrent] = useState<string | null>(file?.original_url || null)

  const userInfo = useAuth()

  useEffect(() => {
    setCurrent(file?.original_url || null)
  }, [file?.original_url])

  async function handleUpload() {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'

    input.onchange = async (e) => {
      const files = (e.target as HTMLInputElement).files
      if (!files || !files[0]) return

      uploadLoadingSignal.value = true
      try {
        const response = await handleUploadFile([files[0]])
        const uploaded = response?.data?.data?.[0]

        if (uploaded?.src) {
          onChange([uploaded])
          setCurrent(uploaded.original_url)
        }
      } catch (error) {
        toast.error(pathOr('Error', ['data', 'message'], error), {
          position: 'top-right',
          richColors: true,
        })
      } finally {
        uploadLoadingSignal.value = false
      }
    }

    input.click()
  }

  return (
    <div className='flex items-center gap-[--space-x3]'>
      <Avatar size='xl' fallback={`${userInfo?.lastname} ${userInfo?.firstname}`} src={current} />

      <div className='btn-group flex items-center'>
        <SignalConsumer signal={uploadLoadingSignal}>
          {({ value: isLoading }) => (
            <Fragment>
              <Button loading={isLoading} onClick={handleUpload} type='button' variant='ghost-neutral' size='sm'>
                {t('upload')}
              </Button>

              <Button
                onClick={() => {
                  setCurrent(null)
                  onChange(null)
                }}
                type='button'
                variant='ghost-neutral'
                size='sm'
              >
                {t('remove')}
              </Button>
            </Fragment>
          )}
        </SignalConsumer>
      </div>
    </div>
  )
}
