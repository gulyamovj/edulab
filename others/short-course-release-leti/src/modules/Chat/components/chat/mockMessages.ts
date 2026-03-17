import { Message } from '../../types'

export const mockMessages: Message[] = [
  {
    id: '1',
    sender: 'user',
    name: 'Malika',
    avatarUrl: 'https://i.pravatar.cc/150?u=malika',
    message:
      'Hi Ms. Saida. I didn’t really understand how to divide fractions. I tried to do the homework, but I got stuck. Could you please explain it again?',
    timestamp: '2025-07-29T11:20:00',
  },
  {
    id: '2',
    sender: 'teacher',
    name: 'Ms. Saida',
    avatarUrl: 'https://i.pravatar.cc/150?u=saida',
    message:
      'Hi Malika! Sure, no problem 😊 When you divide one fraction by another, you keep the first one as it is, and you flip the second one. Then you multiply them.',
    timestamp: '2025-07-29T11:21:00',
  },
  {
    id: '3',
    sender: 'user',
    name: 'Malika',
    avatarUrl: 'https://i.pravatar.cc/150?u=malika',
    message:
      'Oh, so I need to flip the second fraction and then multiply? I didn’t know that! No wonder I got the wrong answers.',
    timestamp: '2025-07-29T11:22:00',
  },
  {
    id: '4',
    sender: 'teacher',
    name: 'Ms. Saida',
    avatarUrl: 'https://i.pravatar.cc/150?u=saida',
    message:
      'Exactly! Always flip the second fraction and multiply. And don’t forget to simplify your answer if you can — that makes it cleaner and easier to understand.',
    timestamp: '2025-07-29T11:23:00',
  },
  {
    id: '5',
    sender: 'user',
    name: 'Malika',
    avatarUrl: 'https://i.pravatar.cc/150?u=malika',
    message:
      'Got it! Thank you so much. I’ll try again with the rest of the homework. Hopefully it’ll make more sense now. 🙏',
    timestamp: '2025-07-29T11:24:00',
  },
  {
    id: '6',
    sender: 'teacher',
    name: 'Ms. Saida',
    avatarUrl: 'https://i.pravatar.cc/150?u=saida',
    message: 'Great! Let me know if you get stuck again — I’m here to help 😊',
    timestamp: '2025-07-29T11:25:00',
  },
]
