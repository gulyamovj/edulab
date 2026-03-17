export type Message = {
  id: string
  sender: 'user' | 'teacher'
  name?: string
  avatarUrl?: string
  message: string
  timestamp: string
}

export interface UserShortInfoDTO {
  id: number
  name: string
  avatar?: string
}

export interface LabelValueDTO {
  label: string
  value: string
}

export interface MessageInfoDTO {
  id?: number | null
  chat_id?: number
  message: string | null
  sender?: UserShortInfoDTO | null
  created?: number | null
  user_id?: string
  sender_role: LabelValueDTO | null
  media?: string | null
  replies_to?: number | null
}

export interface SendMessageDTO {
  id?: number | null
  user_id: number
  message?: string | null
  media?: string | null
  chat_id?: number | null
  replies_to?: number | null
  client_id?: string | null
}

export interface ChatDTO {
  id: number
  title: string
  last_message?: MessageInfoDTO
  unread_count?: number
}

export interface GroupChatDTO {
  id: number
  title: string
  course_id?: number
  participants_count?: number
  last_message?: MessageInfoDTO
}

export interface PageableResponse<T> {
  content: T[]
  totalPages: number
  totalElements: number
  size: number
  number: number
  first: boolean
  last: boolean
  empty: boolean
}

export interface MessageCreateUpdateType {
  id?: number | null
  user_id: number
  message?: string | null
  media?: string | null
  chat_id?: number | null
  replies_to?: number | null
  client_id?: string | null
}
