import { Client, IMessage, StompSubscription } from '@stomp/stompjs'
import { getToken } from '@helpers/storageToken'
import { API_WS_HOST, API_WS_SCHEME, NODE_IS_DEV_MODE } from '@/helpers/httpClient'
import { MessageInfoDTO } from '../types'
import { messagesApi } from '../api'
import { toast } from 'sonner'

export interface IWSConfig {
  subscribeUrl: string
  subscribeDeleteUrl: string
  messageDestinationUrl: string
  // messageDeleteUrl: string
}

const wsUrl = `${API_WS_SCHEME}://${API_WS_HOST}/ws-native`
// const wsUrl = `http://192.168.1.30:8100/ws-native`

// eslint-disable-next-line @typescript-eslint/no-explicit-any
// export default function useWebSocket<T = any, A = any>(config: IWSConfig) {
//   const { messageDestinationUrl, subscribeUrl, subscribeDeleteUrl } = config
//   const userInfo = useAuth()
//   const [client, setClient] = useState<Client | null>(null)
//   const messageSignal = useSignal<{ message: A | null; deletedMessage: { id: number; parent_id?: number } | null }>({
//     message: null,
//     deletedMessage: null,
//   })
//   const token = getToken() ?? ''

//   useEffect(() => {
//     const ws = new Client({
//       brokerURL: wsUrl,
//       connectHeaders: {
//         userId: `${userInfo?.id}`,
//       },
//       webSocketFactory: () => new WebSocket(wsUrl, token),
//       reconnectDelay: 0,
//       onChangeState(state) {
//         console.log('WebSocket state changed to:', state)
//       },

//       onStompError: (frame) => {
//         console.log('Broker reported error: ', frame.headers['message'])
//         console.log('Additional details: ', frame.body)
//       },
//       debug: NODE_IS_PROD_MODE ? undefined : (str) => console.log('Debug:', str),
//       onConnect: () => {
//         // Subscribe to a topic
//         if (ws.connected) {
//           ws.subscribe(subscribeUrl, (message) => {
//             messageSignal((draft) => {
//               draft.message = JSON.parse(message.body) as A
//             })
//           })

//           ws.subscribe(subscribeDeleteUrl, (message) => {
//             messageSignal((draft) => {
//               draft.deletedMessage = JSON.parse(message.body)
//             })
//           })
//         }
//       },
//       onDisconnect: () => {
//         ws.unsubscribe(subscribeUrl)
//       },
//     })

//     ws.activate()
//     setClient(ws)

//     return () => {
//       disconnect(ws)
//       ws.deactivate()
//     }
//   }, [token])

//   function disconnect(ws: Client) {
//     if (ws && ws.connected) {
//       ws.publish({
//         destination: '/app/disconnect',
//         body: JSON.stringify({ userId: `${'userInfo?.userInfo?.id'}` }),
//       })
//     }
//   }

//   // Function to send a message
//   function sendMessage(message: T) {
//     if (client && client.connected) {
//       client.publish({
//         destination: messageDestinationUrl,
//         body: JSON.stringify(message),
//       })
//     }
//   }

//   // Function to delete a message
//   // function deleteMessage(id: number) {
//   //   if (client && client.connected) {
//   //     client.publish({
//   //       destination: messageDeleteUrl,
//   //       body: JSON.stringify({ user_id: 'userInfo?.userInfo?.id', id }),
//   //     })
//   //   }
//   // }

//   return { messageSignal, sendMessage }
// }

export class ChatWebSocketService {
  private client: Client | null = null
  private subscriptions: Map<string, StompSubscription> = new Map()
  private reconnectAttempts = 0
  private maxReconnectAttempts = 5
  private reconnectDelay = 0
  private pendingSubscriptions: Map<string, (message: MessageInfoDTO) => void> = new Map()
  public isSendingMessage = false

  constructor() {
    this.initializeClient()
  }

  private initializeClient() {
    this.client = new Client({
      brokerURL: wsUrl,
      webSocketFactory: () => new WebSocket(wsUrl, getToken() ?? ''),
      connectHeaders: {
        userId: `${12}`,
      },
      debug: NODE_IS_DEV_MODE ? (str) => console.log('[STOMP Debug]:', str) : undefined,
      reconnectDelay: this.reconnectDelay,
      heartbeatIncoming: 0,
      heartbeatOutgoing: 0,
      onConnect: () => {
        // console.log('[WebSocket] Connected')
        this.reconnectAttempts = 0
        // Subscribe to any pending subscriptions
        this.pendingSubscriptions.forEach((onMessage, topic) => {
          this.subscribeToTopic(topic, onMessage)
        })
        this.pendingSubscriptions.clear()
      },
      onStompError: (frame) => {
        console.error('[WebSocket] STOMP error:', frame.headers['message'], frame.body)
      },
      onWebSocketError: (event) => {
        console.error('[WebSocket] WebSocket error:', event)
        this.handleReconnect()
      },
      onDisconnect: () => {
        // console.log('[WebSocket] Disconnected')
      },
    })
  }

  private handleReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++
      // console.log(`[WebSocket] Reconnecting... Attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts}`)
    } else {
      console.error('[WebSocket] Max reconnection attempts reached')
    }
  }

  setUserId(userId: number) {
    if (this.client) {
      this.client.connectHeaders.userId = `${userId}`
    }
  }

  connect() {
    if (this.client && !this.client.active) {
      this.client.activate()
    }
  }

  disconnect() {
    if (this.client) {
      // Unsubscribe from all topics
      this.subscriptions.forEach((subscription) => {
        subscription.unsubscribe()
      })
      this.subscriptions.clear()

      // Deactivate the client
      this.client.deactivate()
    }
  }

  subscribeToChat(chatId: number, onMessage: (message: MessageInfoDTO) => void): () => void {
    if (!this.client) {
      console.error('[WebSocket] Client not initialized')
      return () => {}
    }

    const topic = `/topic/messages.${chatId}`

    // Wait for connection if not connected
    if (!this.client.connected) {
      // console.log('[WebSocket] Not connected yet, adding to pending subscriptions:', topic)
      this.pendingSubscriptions.set(topic, onMessage)
      this.connect()
    } else {
      this.subscribeToTopic(topic, onMessage)
    }

    // Return unsubscribe function
    return () => {
      this.unsubscribeFromTopic(topic)
      this.pendingSubscriptions.delete(topic)
    }
  }

  private subscribeToTopic(topic: string, onMessage: (message: MessageInfoDTO) => void) {
    if (!this.client || !this.client.connected) {
      // console.error('[WebSocket] Cannot subscribe, client not connected')
      return
    }

    // Unsubscribe if already subscribed
    if (this.subscriptions.has(topic)) {
      this.subscriptions.get(topic)?.unsubscribe()
    }

    const subscription = this.client.subscribe(topic, (message: IMessage) => {
      try {
        const messageData: MessageInfoDTO = JSON.parse(message.body)
        onMessage(messageData)
      } catch (error) {
        console.error('[WebSocket] Error parsing message:', error)
      }
    })

    this.subscriptions.set(topic, subscription)
    // console.log('[WebSocket] Subscribed to:', topic)
  }

  private unsubscribeFromTopic(topic: string) {
    const subscription = this.subscriptions.get(topic)
    if (subscription) {
      subscription.unsubscribe()
      this.subscriptions.delete(topic)
      // console.log('[WebSocket] Unsubscribed from:', topic)
    }
  }

  isConnected(): boolean {
    return this.client?.connected || false
  }

  updateAuthToken(token: string) {
    if (this.client) {
      this.client.connectHeaders = {
        Authorization: `Bearer ${token}`,
      }
    }
  }

  sendMessage(chatId: number, message: MessageInfoDTO) {
    // if (!this?.client || !this?.client?.connected) {
    //   console.error('[WebSocket] Cannot send message, client not connected')
    //   return
    // }

    if (this.client && this.client.connected) {
      this.isSendingMessage = true

      const destination = `/app/chat/send/${chatId}`

      try {
        this.client.publish({
          destination,
          body: JSON.stringify(message),
        })

        this.isSendingMessage = false
        // console.log('[WebSocket] Message sent to:', destination)
      } catch (error) {
        this.isSendingMessage = false
        console.error('[WebSocket] Error sending message:', error)
      }
    }
  }

  fetchInitialMessages(chat_id: number) {
    return messagesApi('/chat/all', 'get', { queryParams: { chat_id } })
      .then((response) => response.data)
      .catch((err) => {
        toast.error(err?.message || err?.data?.message || 'Error', {
          position: 'top-right',
          richColors: true,
        })
      })
  }
}

// Singleton instance
export const chatWebSocketService = new ChatWebSocketService()
