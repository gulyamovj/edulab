import { getInstance } from '@helpers/httpClient'
import { AxiosRequestConfig } from 'axios'

const uploadToServer = getInstance('/media/upload/react', {
  headers: {
    'Content-Type': 'multipart/form-data',
  },
})

export const handleUploadFile = (values: File[], config?: AxiosRequestConfig) => {
  const formData = new FormData()
  const filesList = Array.from(values)
  filesList.forEach((file) => formData.append('files', file))
  return uploadToServer('', 'post', { data: formData, ...(config && config) })
}
