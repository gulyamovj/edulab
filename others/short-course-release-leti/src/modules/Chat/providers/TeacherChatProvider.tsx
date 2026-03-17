import { createContext, useContext, useState, ReactNode, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getGroupedChatsQuery } from '../api'
import { MessageInfoDTO } from '../types'
import { definitions } from '@/types/schema'
import { chatWebSocketService } from '../services/websocket'
import { useAuth } from '@/context/AuthProvider'
import { format } from 'date-fns'
import { Target, useSignal } from '@/hooks'

export type TeacherChat = {
  id: number
  title?: string
}

export type Student = {
  id: number
  name: string
}

type GroupedMessages = Record<string, MessageInfoDTO[]>

type ChatContextType = {
  selectedChat: definitions['ChatInfoDTO'] | null
  setSelectedChat: (chat: definitions['ChatInfoDTO'] | null) => void

  selectedGroupChat: definitions['ChatGroupedByCourseDTO'] | null
  setSelectedGroupChat: (chat: definitions['ChatGroupedByCourseDTO'] | null) => void

  selectedStudent: definitions['ChatInfoDTO'] | null
  setSelectedStudent: (student: definitions['ChatInfoDTO'] | null) => void

  // Messages state
  // messages: GroupedMessages
  // setMessages: (messages: GroupedMessages | ((prev: GroupedMessages) => GroupedMessages)) => void
  messagesSignal: Target<{ groupedMessages: GroupedMessages }>

  // Send message
  sendMessage(chatId: number, message: MessageInfoDTO): void
  isSendingMessage: boolean

  // Chats data
  groupedChats: definitions['ChatGroupedByCourseDTO'][] | null
  // groupChats: GroupChatDTO[] | null
  isLoadingChats: boolean
  // isLoadingGroupChats: boolean

  // WebSocket connection status
  isConnected: boolean
}

const ChatContext = createContext<ChatContextType | undefined>(undefined)

// eslint-disable-next-line react-refresh/only-export-components
export function useChat() {
  const context = useContext(ChatContext)
  if (!context) {
    throw new Error('useChat must be used inside ChatProvider')
  }
  return context
}

function groupMessagesByDate(messages: MessageInfoDTO[]) {
  return messages.reduce<GroupedMessages>((acc, msg) => {
    const date = new Date(msg?.created || 0)
    const key = format(date, 'd MMMM yyyy')
    if (!acc[key]) acc[key] = []
    acc[key].push(msg)
    return acc
  }, {})
}

export function ChatProvider({ children }: { children: ReactNode }) {
  const [selectedGroupChat, setSelectedGroupChat] = useState<definitions['ChatGroupedByCourseDTO'] | null>(null)
  const [selectedChat, setSelectedChat] = useState<definitions['ChatInfoDTO'] | null>(null)
  const [selectedStudent, setSelectedStudent] = useState<definitions['ChatInfoDTO'] | null>(null)
  const messagesSignal = useSignal<{ groupedMessages: GroupedMessages }>({ groupedMessages: {} })
  // const [messages, setMessages] = useState<GroupedMessages>({})
  const [isConnected, setIsConnected] = useState(false)
  const userInfo = useAuth()

  // Fetch all paged chats
  const { data: groupedChatsData, isLoading: isLoadingGroupedChats } = useQuery(getGroupedChatsQuery({}))

  useEffect(() => {
    if (!userInfo?.id) return
    // Set user ID in WebSocket service
    chatWebSocketService.setUserId(userInfo?.id ?? 0)

    // Connect to WebSocket
    chatWebSocketService.connect()
    setIsConnected(chatWebSocketService.isConnected())
  }, [userInfo?.id])

  // WebSocket connection and subscription
  useEffect(() => {
    // Check connection status periodically
    const intervalId = setInterval(() => {
      setIsConnected(chatWebSocketService.isConnected())
    }, 1000)

    return () => {
      clearInterval(intervalId)
      chatWebSocketService.disconnect()
    }
  }, [])

  // Fetch initial messages when selectedChat changes
  useEffect(() => {
    if (selectedChat?.id) {
      // Fetch initial messages for the selected chat
      chatWebSocketService.fetchInitialMessages(selectedChat.id).then((initialMessages) => {
        const groupedMessages = groupMessagesByDate(initialMessages as MessageInfoDTO[])
        messagesSignal((draft) => {
          draft.groupedMessages = groupedMessages
        })
      })
    }
  }, [selectedChat?.id])

  // Subscribe to chat messages when a chat is selected
  useEffect(() => {
    if (!selectedChat?.id) {
      return
    }

    const unsubscribe = chatWebSocketService.subscribeToChat(selectedChat.id, (message) => {
      // setMessages((prev) => {
      //   // Check if message already exists to avoid duplicates
      //   const exists = Object.values(prev).some((msgs) => msgs.some((m) => m.id === message.id))
      //   if (exists) return prev
      //   const date = new Date(message?.created || 0)
      //   const key = format(date, 'd MMMM yyyy')
      //   if (!prev[key]) prev[key] = []
      //   prev[key].push(message)
      //   return prev
      // })
      messagesSignal((draft) => {
        const prev = draft.groupedMessages
        // Check if message already exists to avoid duplicates
        const exists = Object.values(prev).some((msgs) => msgs.some((m) => m.id === message.id))
        if (exists) {
          draft.groupedMessages = prev
        } else {
          const date = new Date(message?.created || 0)
          const key = format(date, 'd MMMM yyyy')
          if (!prev[key]) {
            prev[key] = []
          }
          prev[key].push(message)
        }

        draft.groupedMessages = prev
      })
    })

    return () => {
      unsubscribe()
    }
  }, [selectedChat?.id])

  // Clear messages when changing chat
  useEffect(() => {
    // setMessages({})
    messagesSignal((draft) => {
      draft.groupedMessages = {}
    })
  }, [selectedChat?.id])

  return (
    <ChatContext.Provider
      value={{
        selectedChat,
        setSelectedChat,
        selectedGroupChat,
        setSelectedGroupChat,
        selectedStudent,
        setSelectedStudent,
        // setMessages,
        // messages,
        messagesSignal,
        sendMessage: (chatId: number, message: MessageInfoDTO) => chatWebSocketService.sendMessage(chatId, message),
        isSendingMessage: chatWebSocketService.isSendingMessage,
        groupedChats: groupedChatsData || null,
        isLoadingChats: isLoadingGroupedChats,
        isConnected,
      }}
    >
      {children}
    </ChatContext.Provider>
  )
}
