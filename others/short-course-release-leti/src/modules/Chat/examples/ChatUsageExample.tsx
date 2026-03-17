/**
 * Example usage of the Chat functionality with WebSocket
 *
 * This file demonstrates how to:
 * 1. Access chat data (chats and group chats)
 * 2. Send messages
 * 3. Receive messages in real-time via WebSocket
 * 4. Handle chat selection and message state
 */

import { useChat } from '../providers/TeacherChatProvider'
import { useEffect } from 'react'

export function ChatUsageExample() {
  const {
    // Chat selection
    selectedChat,
    setSelectedChat,

    // Messages
    messages,
    setMessages,
    sendMessage,
    isSendingMessage,

    // Available chats
    chats,
    groupChats,
    isLoadingChats,
    isLoadingGroupChats,

    // WebSocket status
    isConnected,
  } = useChat()

  useEffect(() => {
    console.log('WebSocket connected:', isConnected)
  }, [isConnected])

  const handleSendMessage = async () => {
    if (!selectedChat) {
      console.error('No chat selected')
      return
    }

    await sendMessage({
      user_id: 123, // Replace with actual user ID
      message: 'Hello from the chat!',
      chat_id: selectedChat.id,
      client_id: `client-${Date.now()}`, // Unique client ID for deduplication
    })
  }

  const handleSelectChat = (chatId: number) => {
    // Find the chat from the available chats
    const chat = chats?.find(c => c.id === chatId)
    if (chat) {
      setSelectedChat({
        id: chat.id,
        title: chat.title,
      })
    }
  }

  return (
    <div>
      <h1>Chat Example</h1>

      {/* Connection Status */}
      <div>
        Status: {isConnected ? '🟢 Connected' : '🔴 Disconnected'}
      </div>

      {/* Available Chats */}
      <div>
        <h2>Available Chats</h2>
        {isLoadingChats ? (
          <p>Loading chats...</p>
        ) : (
          <ul>
            {chats?.map((chat) => (
              <li key={chat.id} onClick={() => handleSelectChat(chat.id)}>
                {chat.title} {chat.unread_count ? `(${chat.unread_count})` : ''}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Group Chats */}
      <div>
        <h2>Group Chats</h2>
        {isLoadingGroupChats ? (
          <p>Loading group chats...</p>
        ) : (
          <ul>
            {groupChats?.map((chat) => (
              <li key={chat.id}>
                {chat.title} ({chat.participants_count} participants)
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Selected Chat Messages */}
      {selectedChat && (
        <div>
          <h2>Chat: {selectedChat.title}</h2>
          <div>
            {messages.map((msg) => (
              <div key={msg.id}>
                <strong>{msg.sender?.name}:</strong> {msg.message}
                <span>{new Date(msg.created || 0).toLocaleTimeString()}</span>
              </div>
            ))}
          </div>

          <button onClick={handleSendMessage} disabled={isSendingMessage}>
            {isSendingMessage ? 'Sending...' : 'Send Message'}
          </button>
        </div>
      )}
    </div>
  )
}

/**
 * API Endpoints used:
 *
 * GET /messages/chat/all?page=0&size=20
 * - Fetches paginated list of all chats
 * - Returns: PageableResponse<ChatDTO>
 *
 * GET /messages/group/all
 * - Fetches all group chats
 * - Returns: GroupChatDTO[]
 *
 * POST /messages/chat/send/{chatId}
 * - Sends a message to a specific chat
 * - Body: SendMessageDTO
 * - Returns: MessageInfoDTO
 *
 * WebSocket Topic: /topic/messages.{chatId}
 * - Subscribes to real-time messages for a specific chat
 * - Receives: MessageInfoDTO
 */
