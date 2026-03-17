import FileIcon from './FileIcon'
//import { FunctionButton } from '@components/custom/FunctionButton'
import { FunctionButton } from '@new_components'
import { definitions } from '@schema'
import { useTranslation } from 'react-i18next'

type File = definitions['MediaDTO']

type Props = {
  files: File[]
}

export function FileList({ files }: Props) {
  const { t } = useTranslation()
  function handleDownload(url: string) {
    url && window.open(url, '_blank')
  }
  return (
    <div className='files flex flex-col items-start gap-[--space-x3]'>
      {files.map((file, index) => (
        <div key={index} className='flex items-center gap-[--space-x2]'>
          <FileIcon extension={file.extension} size={20} />
          <div className='flex items-center gap-[--space-x3]'>
            <span className='base-subhead text-[--foreground-default]'>{file.original_name}</span>
            <span className='base-subhead text-[--foreground-muted]'>{file.file_size_str}</span>
            <FunctionButton variant='primary' onClick={() => handleDownload(file.url)}>
              {t('download')}
            </FunctionButton>
          </div>
        </div>
      ))}
    </div>
  )
}

export default FileList
