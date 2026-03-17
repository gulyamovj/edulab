# Chat Module Documentation

## Overview

The Chat module provides comprehensive real-time messaging functionality with WebSocket support for instant message delivery and REST API endpoints for chat management.

## Architecture

```
src/modules/Chat/
├── api/                    # API service layer
│   └── index.ts           # REST API endpoints
├── services/              # Business logic services
│   └── websocket.ts       # WebSocket service for real-time messaging
├── providers/             # React Context providers
│   └── TeacherChatProvider.tsx
├── types/                 # TypeScript type definitions
│   └── index.ts
├── constants/             # Constants and configuration
│   └── api.ts
└── components/            # React components
```

## Features

- ✅ Real-time messaging via WebSocket (STOMP protocol)
- ✅ REST API for fetching chats and sending messages
- ✅ Paginated chat list
- ✅ Group chat support
- ✅ Automatic reconnection handling
- ✅ Message deduplication
- ✅ TypeScript type safety

## API Endpoints

### GET `/messages/chat/all`
Fetches paginated list of all chats.

**Query Parameters:**
- `page` (number): Page number (default: 0)
- `size` (number): Page size (default: 20)

**Response:** `PageableResponse<ChatDTO>`

### GET `/messages/group/all`
Fetches all group chats.

**Response:** `GroupChatDTO[]`

### POST `/messages/chat/send/{chatId}`
Sends a message to a specific chat.

**Path Parameters:**
- `chatId` (number): The chat ID

**Request Body:** `SendMessageDTO`
```typescript
{
  id?: number | null
  user_id: number          // Required
  message?: string | null
  media?: string | null
  chat_id?: number | null
  replies_to?: number | null
  client_id?: string | null  // For deduplication
}
```

**Response:** `MessageInfoDTO`

## WebSocket

### Connection
The WebSocket connection is automatically established when the ChatProvider mounts.

**URL:** `ws://{API_URL}/ws` or `wss://{API_URL}/ws`

### Subscription Topic
Subscribe to receive real-time messages for a specific chat:

**Topic:** `/topic/messages.{chatId}`

**Message Format:** `MessageInfoDTO`
```typescript
{
  id: number | null
  message: string | null
  sender: UserShortInfoDTO | null
  created: number | null          // Unix timestamp
  sender_role: LabelValueDTO | null
  media?: string | null
  replies_to?: number | null
}
```

## Usage

### 1. Wrap your component with ChatProvider

```tsx
import { ChatProvider } from '@/modules/Chat/providers/TeacherChatProvider'

function App() {
  return (
    <ChatProvider>
      <YourChatComponent />
    </ChatProvider>
  )
}
```

### 2. Use the useChat hook

```tsx
import { useChat } from '@/modules/Chat/providers/TeacherChatProvider'

function ChatComponent() {
  const {
    // Chat selection
    selectedChat,
    setSelectedChat,

    // Messages
    messages,
    sendMessage,
    isSendingMessage,

    // Available chats
    chats,
    groupChats,

    // Connection status
    isConnected
  } = useChat()

  // Your component logic...
}
```

### 3. Send a message

```tsx
const handleSendMessage = async () => {
  await sendMessage({
    user_id: currentUserId,
    message: 'Hello!',
    chat_id: selectedChat.id,
    client_id: `${currentUserId}-${Date.now()}` // For deduplication
  })
}
```

### 4. Receive messages in real-time

Messages are automatically received via WebSocket when a chat is selected. They are added to the `messages` array in the context.

```tsx
useEffect(() => {
  console.log('New messages:', messages)
}, [messages])
```

## Type Definitions

### ChatDTO
```typescript
interface ChatDTO {
  id: number
  title: string
  last_message?: MessageInfoDTO
  unread_count?: number
}
```

### GroupChatDTO
```typescript
interface GroupChatDTO {
  id: number
  title: string
  course_id?: number
  participants_count?: number
  last_message?: MessageInfoDTO
}
```

### MessageInfoDTO
```typescript
interface MessageInfoDTO {
  id: number | null
  message: string | null
  sender: UserShortInfoDTO | null
  created: number | null
  sender_role: LabelValueDTO | null
  media?: string | null
  replies_to?: number | null
}
```

## WebSocket Service

The `ChatWebSocketService` class handles all WebSocket operations:

```typescript
import { chatWebSocketService } from '@/modules/Chat/services/websocket'

// Connect (usually automatic)
chatWebSocketService.connect()

// Subscribe to chat
const unsubscribe = chatWebSocketService.subscribeToChat(
  chatId,
  (message) => {
    console.log('New message:', message)
  }
)

// Unsubscribe
unsubscribe()

// Disconnect
chatWebSocketService.disconnect()

// Check connection status
const connected = chatWebSocketService.isConnected()
```

## Error Handling

- API errors are displayed via `errorToast()`
- WebSocket errors trigger automatic reconnection (max 5 attempts)
- Connection status is available via `isConnected` in the context

## Configuration

WebSocket and API configuration is in [src/constants/api.ts](../../constants/api.ts):

```typescript
export const API_WS_SCHEME = NODE_ENV !== 'development' ? 'wss' : 'ws'
export const API_URL = // ... configured URL
```

## Best Practices

1. **Always provide a `client_id`** when sending messages to enable deduplication
2. **Check `isConnected`** before relying on real-time updates
3. **Handle loading states** using `isLoadingChats` and `isSendingMessage`
4. **Clear messages** when switching chats (handled automatically)
5. **Unsubscribe** from WebSocket topics when component unmounts (handled automatically)

## Troubleshooting

### Messages not appearing in real-time
- Check `isConnected` status
- Verify the correct chat is selected
- Check browser console for WebSocket errors
- Ensure the backend WebSocket server is running

### Duplicate messages
- Ensure you're providing a unique `client_id` when sending messages
- The provider automatically filters duplicate messages by ID

### Connection issues
- Check CORS settings on the backend
- Verify WebSocket URL is correct
- Check authentication token is valid
