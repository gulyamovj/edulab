import { ReactNode } from '@tanstack/react-router'
import { forwardRef, useEffect, useState } from 'react'
import { DropEvent, DropzoneOptions, useDropzone } from 'react-dropzone'
import { FieldError } from 'react-hook-form'
import { cn } from '@src/utils'
import { definitions } from '@schema'
import { Button, ButtonClose, CircleProgress, ProgressProps, Label, LabelProps } from '@new_components'
import { getInstance } from '@helpers/httpClient'
import { Target, useSignal } from '@hooks'
import { propOr } from 'ramda'
import { AxiosProgressEvent } from 'axios'
import { SignalConsumer, SignalConsumerWithSelector } from '@src/components'
import { nanoid } from 'nanoid'
import { ArrowUpToLine } from 'lucide-react'
import { CloseCircle, TickCircle } from 'iconsax-react'
import { t } from 'i18next'
import { formatBytes } from '@helpers/formatBytes'

type FileWithId = { id?: string; file?: File }

export type FileType = Partial<definitions['MediaDTO']> & FileWithId

type StatusType = { status: 'failed' | 'uploading' | 'uploaded'; error?: unknown }

const instance = getInstance('/media/upload/react')

type Props = {
  afterChange?: <T extends FileType>(files: T[], event?: DropEvent) => void
  beforeChange?: <T extends FileType>(files: T[], event?: DropEvent) => void
  onUnmount?: () => void
  onChange: <T extends FileType>(files: T[], event?: DropEvent) => void
  label?: ReactNode
  error?: FieldError
  labelProps?: LabelProps
  size?: 'sm' | 'md' | 'lg'
  value?: FileType[]
  dropzoneProps?: DropzoneOptions
  uploadOnDrop?: boolean
  single?: boolean
  timeout?: number
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'accept' | 'onChange' | 'onDrop' | 'size'>

export const FileUpload = forwardRef<HTMLInputElement, Props>(
  (
    {
      label,
      labelProps,
      size = 'md',
      single,
      error,
      id,
      onChange,
      beforeChange,
      afterChange,
      value: fieldValue,
      uploadOnDrop = true,
      timeout,
      ...props
    },
    _ref,
  ) => {
    const progressSignal = useSignal<Record<string, number>>({})
    const filesSignal = useSignal<(StatusType & FileType)[]>([])
    const abortsSignal = useSignal<Record<string, AbortController>>({})

    useEffect(() => {
      if (fieldValue?.length) {
        filesSignal((draft) => {
          draft.push(
            ...fieldValue.map((file) => ({ ...file, status: 'uploaded' as 'failed' | 'uploading' | 'uploaded' })),
          )
        })
      }
    }, [])

    async function onDropAccepted(acceptedFiles: (File & { id?: string })[], event: DropEvent) {
      const filesWithId: (StatusType & FileType)[] = acceptedFiles.map((file) => {
        const index = file.name.lastIndexOf('.')
        const extension = index > -1 ? file.name.slice(index) : ''
        const fileName = extension ? file.name.slice(0, index).replaceAll('.', '_') + extension : '' + ''
        const blob = new File([file], fileName, { type: file.type })
        return {
          status: 'uploading',
          id: nanoid(),
          file: blob,
        }
      })

      filesSignal((draft) => {
        draft.push(...filesWithId)
      })

      if (!uploadOnDrop) {
        handleChange([...(fieldValue || []), ...filesWithId], event)
      } else {
        const res = await Promise.allSettled(uploadFiles(filesWithId))
        const listOfUploadedFiles = res
          .filter((item): item is PromiseFulfilledResult<StatusType & FileType> => {
            return item.status === 'fulfilled' && item.value.status === 'uploaded'
          })
          .map((item) => item.value)

        handleChange([...(fieldValue || []), ...listOfUploadedFiles], event)
      }
    }

    function uploadFiles(files: (StatusType & FileType)[]) {
      const listOfPromises: Promise<StatusType & FileType>[] = []

      files.forEach((file) => {
        listOfPromises.push(
          handleAcceptedFiles(file)
            .then(({ data }) => {
              const uploadedFile: StatusType & FileType = { id: file.id, ...data.data[0], status: 'uploaded' }
              const index = filesSignal.getValue().findIndex((it) => it.id === uploadedFile.id)
              if (index > -1) {
                filesSignal((draft) => {
                  draft[index] = {
                    ...draft[index],
                    ...uploadedFile,
                  }
                })
              }
              return uploadedFile
            })
            .catch((error) => {
              const unuploadedFile: StatusType & FileType = { id: file.id, status: 'failed', error }
              const index = filesSignal.getValue().findIndex((it) => it.id === unuploadedFile.id)
              if (index > -1) {
                filesSignal((draft) => {
                  draft[index] = {
                    ...draft[index],
                    ...unuploadedFile,
                  }
                })
                abortsSignal((draft) => {
                  delete draft[file.id!]
                })
                progressSignal((draft) => {
                  delete draft[file.id!]
                })
              }

              return { ...unuploadedFile, ...filesSignal.getValue()[index] }
            }),
        )
      })
      return listOfPromises
    }

    const { getRootProps, getInputProps, open } = useDropzone({
      onDropAccepted,
      ...props.dropzoneProps,
    })

    function handleAcceptedFiles(data: StatusType & FileType) {
      const formData = new FormData()
      formData.append('files', data.file!)
      return instance('', 'post', {
        data: formData,
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout,
        onBefore(abortController) {
          abortsSignal((draft) => {
            draft[data.id!] = abortController
          })
        },
        onUploadProgress(progressEvent) {
          const progress = +propOr<number, AxiosProgressEvent, number>(0, 'progress', progressEvent).toFixed(2) * 100
          progressSignal((draft) => {
            draft[data.id!] = progress
          })
          if (progress === 100) {
            abortsSignal((draft) => {
              delete draft[data.id!]
            })
          }
        },
      })
    }

    function handleChange<T extends FileType>(value: T[], event?: DropEvent) {
      beforeChange && beforeChange(value, event)
      onChange && onChange(value)
      afterChange && afterChange(value, event)
    }

    return (
      <div className='wrapper flex w-full flex-col gap-[--space-x2-5]'>
        {label && (
          <Label
            {...labelProps}
            size={size}
            variant={props.disabled ? 'disabled' : error ? 'error' : 'default'}
            className={cn(labelProps?.className)}
            htmlFor={id}
          >
            {label}
          </Label>
        )}
        {single ? (
          !fieldValue?.length && (
            <div
              {...getRootProps({
                className:
                  'dropzone flex flex-col items-center justify-center rounded-md border-2 cursor-pointer border-[--border-soft] border-dashed px-[--space-x4] py-[--space-x6] transition-colors hover:border-[--accent-muted]',
                onClick: (e) => {
                  e.preventDefault()
                  e.stopPropagation()
                },
              })}
              onClick={open}
            >
              <input {...getInputProps({ multiple: false })} />
              <div className='base-paragraph-2 flex h-full w-full items-center justify-center gap-[--space-x3] text-center text-[--foreground-default]'>
                <span className='icon [&_svg]:size-[--size-24]'>
                  <ArrowUpToLine />
                </span>
                <div className='flex items-center'>
                  <p>Drop your file here, or browse</p>
                </div>
              </div>
            </div>
          )
        ) : (
          <div
            {...getRootProps({
              className:
                'dropzone flex flex-col items-center justify-center rounded-md border-2 cursor-pointer border-[--border-soft] border-dashed px-[--space-x4] py-[--space-x6] transition-colors hover:border-[--accent-muted]',
              onClick: (e) => {
                e.preventDefault()
                e.stopPropagation()
              },
            })}
            onClick={open}
          >
            <input {...getInputProps({ multiple: true })} />
            <div className='base-paragraph-2 flex h-full w-full items-center justify-center gap-[--space-x3] text-center text-[--foreground-default]'>
              <span className='icon [&_svg]:size-[--size-24]'>
                <ArrowUpToLine />
              </span>
              <div className='flex items-center'>
                <p>Drop your files here, or browse</p>
              </div>
            </div>
          </div>
        )}
        <SignalConsumer signal={filesSignal}>
          {({ value: files }) => {
            return (
              files.length > 0 && (
                <div>
                  <ul className='flex flex-col gap-[--space-x3]'>
                    {files.map((item, index) => {
                      return (
                        <li key={item.id || index}>
                          <div className='flex items-center gap-[--space-x3]'>
                            {item.status === 'uploading' ? (
                              <SignalConsumerWithSelector
                                selector={(selection) => selection[item.id!] || 0}
                                signal={progressSignal}
                              >
                                {({ value, signal }) => {
                                  return (
                                    <ProgressWrapper
                                      progressSignal={signal}
                                      id={item.id!}
                                      value={value}
                                      size={24}
                                      strokeWidth={2}
                                    />
                                  )
                                }}
                              </SignalConsumerWithSelector>
                            ) : (
                              <span
                                className={cn(
                                  'icon [&_svg]:size-[--size-24]',
                                  item.status === 'failed' && 'text-[--error-default]',
                                  item?.status === 'uploaded' && 'text-[--success-default]',
                                )}
                              >
                                {item.status === 'failed' ? (
                                  <CloseCircle variant='Bold' />
                                ) : (
                                  <TickCircle variant='Bold' />
                                )}
                              </span>
                            )}
                            <div className='flex grow flex-col gap-[--space-1]'>
                              <span className='base-paragraph-2 text-[--foreground-default]'>
                                {item.file?.name || item.original_name}
                              </span>
                              <span
                                className={cn(
                                  'base-caption-1',
                                  item.status === 'failed' && 'text-[--error-default]',
                                  item.status === 'uploaded' && 'text-[--success-default]',
                                  item.status === 'uploading' && 'text-[--foreground-muted]',
                                )}
                              >
                                {item?.file_size ? formatBytes(item?.file_size) : item.file_size_str}
                              </span>
                            </div>
                            <div className='flex shrink-0 items-center gap-[--space-1]'>
                              {item.status === 'failed' ? (
                                <Button
                                  variant='secondary-neutral'
                                  size='sm'
                                  type='button'
                                  onClick={async (e) => {
                                    e.preventDefault()
                                    filesSignal((draft) => {
                                      const index = draft.findIndex((it) => it.id === item.id)
                                      if (index > -1) {
                                        draft[index].status = 'uploading'
                                      }
                                    })
                                    const res = await uploadFiles([{ ...item, status: 'uploading' }])[0]
                                    if (res.status === 'uploaded') {
                                      handleChange([...(fieldValue || []), res])
                                    }
                                  }}
                                >
                                  {t('retry')}
                                </Button>
                              ) : null}
                              <SignalConsumerWithSelector
                                signal={abortsSignal}
                                selector={(selection) => selection[item.id!]}
                              >
                                {({ value: abortController, signal: abortsSignal }) => (
                                  <ButtonClose
                                    size='sm'
                                    onClick={() => {
                                      if (abortController) {
                                        abortController.abort('Cancelled')
                                      }
                                      const filtered = files.filter((it) => it.id !== item.id)
                                      if (item.src && fieldValue?.length) {
                                        handleChange(fieldValue?.filter((it) => it.id !== item.id))
                                      }
                                      filesSignal.value = filtered
                                      progressSignal((draft) => {
                                        delete draft[item.id!]
                                      })
                                      abortsSignal((draft) => {
                                        delete draft[item.id!]
                                      })
                                    }}
                                  />
                                )}
                              </SignalConsumerWithSelector>
                            </div>
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )
            )
          }}
        </SignalConsumer>
      </div>
    )
  },
)

function ProgressWrapper(
  props: { progressSignal: Target<Record<string, number>>; id: string | number } & ProgressProps,
) {
  const [lock, setLock] = useState(false)

  useEffect(() => {
    if (props.value === 100) {
      props.progressSignal((draft) => {
        delete draft[props.id]
      })
      setLock(true)
    }
  }, [props.value])

  return <CircleProgress {...props} lock={lock} />
}
