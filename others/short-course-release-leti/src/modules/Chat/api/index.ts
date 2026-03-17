import { getInstance } from '@helpers/httpClient'
import { queryOptions } from '@tanstack/react-query'
import { errorToast } from '@utils'
import { GROUP_CHAT, CHAT, MESSAGES } from '../constants/api'
import { GroupChatDTO } from '../types'

export const chatApi = getInstance(CHAT)
export const groupChatApi = getInstance(GROUP_CHAT)
export const messagesApi = getInstance(MESSAGES)

// Get all paged chats
export const getGroupedChatsQuery = ({
  staleTime = 2000,
  enabled = true,
}: {
  staleTime?: number
  enabled?: boolean
}) => {
  return queryOptions({
    staleTime,
    queryKey: [chatApi.url, 'course/grouped'],
    enabled,
    queryFn: async () => {
      try {
        const res = await chatApi('course/grouped', 'get').then((response) => response.data)
        return res
      } catch (error) {
        errorToast(error)
        return null
      }
    },
  })
}

// Get all group chats
export const getAllGroupChatsQuery = ({
  staleTime = 2000,
  enabled = true,
}: {
  staleTime?: number
  enabled?: boolean
}) => {
  return queryOptions({
    staleTime,
    queryKey: [groupChatApi.url, 'all'],
    enabled,
    queryFn: async () => {
      try {
        return groupChatApi('/all', 'get', {}).then((response) => response.data as GroupChatDTO[])
      } catch (error) {
        errorToast(error)
        return null
      }
    },
  })
}

// Send message to chat
// export const sendChatMessage = async (chatId: number, messageData: SendMessageDTO) => {
//   try {
//     const response = await chatApi('/chat/send/{chatId}', 'post', {
//       pathParams: { chatId: chatId.toString() },
//       data: messageData,
//     })
//     return response.data as MessageInfoDTO
//   } catch (error) {
//     errorToast(error)
//     throw error
//   }
// }

// Get chat messages (optional, for initial load)
// export const getChatMessagesQuery = ({
//   chatId,
//   page = 0,
//   size = 50,
//   staleTime = 1000,
//   enabled = true,
// }: {
//   chatId: number
//   page?: number
//   size?: number
//   staleTime?: number
//   enabled?: boolean
// }) => {
//   return queryOptions({
//     staleTime,
//     queryKey: [chatApi.url, 'messages', chatId, page, size],
//     enabled: enabled && !!chatId,
//     queryFn: async () => {
//       try {
//         return chatApi('/chat/{chatId}/messages', 'get', {
//           pathParams: { chatId: chatId.toString() },
//           queryParams: { page, size },
//         }).then((response) => response.data as PageableResponse<MessageInfoDTO>)
//       } catch (error) {
//         errorToast(error)
//         return null
//       }
//     },
//   })
// }
