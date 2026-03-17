import { ReactNode, useEffect, useState } from 'react'
import { handleUploadFile } from '@/utils'
import { definitions } from '@/types/schema'
import { useSignal } from '@/hooks'
import { SignalConsumer } from '@/components'
import { FileType, Loader } from '@/new_components'
import { ArrowUpToLine } from 'lucide-react'
import { pathOr } from 'ramda'
import { toast } from 'sonner'
import { useTranslation } from 'react-i18next'

interface FileUploaderProps {
  accept?: string
  maxSize?: number
  title?: string
  subtitle?: string
  icon: ReactNode
  className?: string
  file?: FileType | null
  onChange: (file: definitions['MediaDTO'][] | null) => void
}

export default function FileUploader({
  file,
  onChange,
  accept = 'image/png,image/jpeg,image/webp,video/mp4,video/quicktime',
  maxSize = 2, // 2MB default
  title = 'Thumbnail',
  subtitle = 'PNG file with transparency 250 by 250 px',
  icon,
  className = '',
}: FileUploaderProps) {
  const { t } = useTranslation()
  const [preview, setPreview] = useState<string | null>(null)
  const uploadLoadingSignal = useSignal(false)

  useEffect(() => {
    processVideo()
  }, [file?.url])

  async function processVideo() {
    const fileExtension = file?.extension?.toLocaleUpperCase()
    if (fileExtension?.includes('MP4') || fileExtension?.includes('MOV')) {
      try {
        const videoUrl = file?.url || ''
        const video = document.createElement('video')
        video.src = videoUrl
        video.crossOrigin = 'anonymous'

        await new Promise<void>((resolve, reject) => {
          video.onloadedmetadata = () => {
            video.currentTime = 5
          }
          video.onseeked = () => {
            const canvas = document.createElement('canvas')
            canvas.width = video.videoWidth
            canvas.height = video.videoHeight
            const ctx = canvas.getContext('2d')
            if (ctx) {
              ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
              const imageUrl = canvas.toDataURL('image/png')
              setPreview(imageUrl)
            }
            URL.revokeObjectURL(videoUrl)
            resolve()
          }
          video.onerror = (err) => {
            URL.revokeObjectURL(videoUrl)
            reject(err)
          }
        })
      } catch (error) {
        toast.error(pathOr('Error', ['data', 'message'], error), {
          position: 'top-right',
          richColors: true,
        })
      }
    } else {
      setPreview(file?.original_url || null)
    }
  }

  function handleUpload() {
    const imgEl = document.createElement('input')
    imgEl.type = 'file'
    imgEl.accept = accept
    imgEl.onchange = async (e) => {
      uploadLoadingSignal.value = true
      const files = (e.target as HTMLInputElement)?.files
      if (!files || files.length === 0) return

      const file = files[0]

      if (file.size > maxSize * 1024 * 1024) {
        toast.error(t('fileSizeExceeds', { maxSize: `${maxSize}MB` }), {
          position: 'top-center',
          richColors: true,
        })
        return
      }

      try {
        if (file.type.startsWith('video/')) {
          const videoUrl = URL.createObjectURL(file)
          const video = document.createElement('video')
          video.src = videoUrl
          video.crossOrigin = 'anonymous'

          await new Promise<void>((resolve, reject) => {
            video.onloadedmetadata = () => {
              video.currentTime = 5
            }
            video.onseeked = () => {
              const canvas = document.createElement('canvas')
              canvas.width = video.videoWidth
              canvas.height = video.videoHeight
              const ctx = canvas.getContext('2d')
              if (ctx) {
                ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
                const imageUrl = canvas.toDataURL('image/png')
                setPreview(imageUrl)
              }
              URL.revokeObjectURL(videoUrl)
              resolve()
            }
            video.onerror = (err) => {
              URL.revokeObjectURL(videoUrl)
              reject(err)
            }
          })
        }

        // Upload file as usual
        const res = await handleUploadFile([file])
        if (res?.data?.data[0]?.src) {
          onChange(res.data.data)
          if (!file.type.startsWith('video/')) {
            setPreview(res.data.data[0].original_url || null)
          }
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
    imgEl.click()
  }

  return (
    <div
      className={`group relative flex h-full w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-[--neutral-container-soft] ${className}`}
      onClick={handleUpload}
    >
      <SignalConsumer signal={uploadLoadingSignal}>
        {({ value: isLoading }) =>
          isLoading ? (
            <div className='relative z-[1] flex h-full flex-col items-center justify-center gap-[--space-x5]'>
              <Loader size='md' variant='secondary' />
            </div>
          ) : preview ? (
            <>
              <div className='absolute inset-0 z-[1] h-full w-full'>
                <img src={preview} alt='Course thumbnail' className='h-full w-full object-cover' />
              </div>

              <div className='hover__block absolute inset-0 z-[2] flex items-center justify-center bg-black/50 opacity-0 transition-opacity group-hover:opacity-100'>
                <div className='flex flex-col items-center gap-[--space-x5] text-center text-[--static-white]'>
                  <span className='icon [&_svg]:size-[--size-24]'>
                    <ArrowUpToLine />
                  </span>

                  <div className='flex flex-col items-center gap-[--space-x2]'>
                    <h3 className='base-title-3'>
                      {title.includes('video') ? t('changePreviewVideo') : t('changeThumbnailPhoto')}
                    </h3>
                    <p className='base-footnote'>{subtitle}</p>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className='relative z-[1] flex h-full flex-col items-center justify-center gap-[--space-x5]'>
                <span className='icon text-[--foreground-default] [&_svg]:size-[--size-24]'>{icon}</span>
                <div className='flex flex-col items-center gap-[--space-x2] text-center'>
                  <h3 className='base-title-3 text-[--foreground-default]'>{title}</h3>
                  <p className='base-footnote text-[--foreground-soft]'>{subtitle}</p>
                </div>
              </div>
            </>
          )
        }
      </SignalConsumer>
    </div>
  )
}
