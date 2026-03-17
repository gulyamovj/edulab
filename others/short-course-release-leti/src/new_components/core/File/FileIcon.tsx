import docIcon from '@assets/icons/file-icons/doc.svg'
import xlsIcon from '@assets/icons/file-icons/xls.svg'
import pptIcon from '@assets/icons/file-icons/ppt.svg'
import pdfIcon from '@assets/icons/file-icons/pdf.svg'
import imgIcon from '@assets/icons/file-icons/image.svg'
import zipIcon from '@assets/icons/file-icons/zip.svg'
import videoIcon from '@assets/icons/file-icons/video.svg'
import musicIcon from '@assets/icons/file-icons/music.svg'
import otherIcon from '@assets/icons/file-icons/other.svg'

const fileIcons: Record<string, string> = {
  doc: docIcon,
  docx: docIcon,
  txt: docIcon,
  csv: docIcon,
  xls: xlsIcon,
  xlsx: xlsIcon,
  ppt: pptIcon,
  pptx: pptIcon,
  pdf: pdfIcon,
  jpg: imgIcon,
  jpeg: imgIcon,
  png: imgIcon,
  gif: imgIcon,
  zip: zipIcon,
  rar: zipIcon,
  mp4: videoIcon,
  avi: videoIcon,
  mp3: musicIcon,
  wav: musicIcon,
  other: otherIcon,
}

interface FileIconProps {
  extension: string
  size?: number
}

const FileIcon: React.FC<FileIconProps> = ({ extension, size = 24 }) => {
  const iconSrc = fileIcons[extension.toLowerCase()] || otherIcon
  return <img src={iconSrc} alt={extension} width={size} height={size} />
}

export default FileIcon
