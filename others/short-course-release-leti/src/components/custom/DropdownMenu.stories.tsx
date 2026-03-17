import {
  DropdownMenuGroup,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuTrigger,
} from '@radix-ui/react-dropdown-menu'
import { Meta, StoryObj } from '@storybook/react'
import {
  Cloud,
  CreditCard,
  Github,
  Keyboard,
  LifeBuoy,
  LogOut,
  Mail,
  MessageSquare,
  Plus,
  PlusCircle,
  Settings,
  User,
  UserPlus,
  Users,
} from 'lucide-react'

import { Button } from './Button'
import { DropdownMenu } from './Dropdown/DropdownMenu'
import { DropdownMenuContent } from './Dropdown/DropdownMenuContent'
import { DropdownMenuItem } from './Dropdown/DropdownMenuItem'
import { DropdownMenuLabel } from './Dropdown/DropdownMenuLabel'
import { DropdownMenuSeparator } from './Dropdown/DropdownMenuSeparator'
import { DropdownMenuShortcut } from './Dropdown/DropdownMenuShortcut'
import { DropdownMenuSubContent } from './Dropdown/DropdownMenuSubContent'
import { DropdownMenuSubTrigger } from './Dropdown/DropdownMenuSubTrigger'

const meta: Meta<typeof DropdownMenu> = {
  component: DropdownMenu,
  argTypes: {
    dir: {
      control: 'select',
      options: ['ltr', 'rtl'],
    },
    open: {
      type: 'boolean',
      control: false,
      description: 'The controlled open state of the dialog. Must be used in conjunction with **onOpenChange**.',
    },
    defaultOpen: {
      type: 'boolean',
    },
    modal: {
      type: 'boolean',
      description:
        'The modality of the dialog. When set to **true**, interaction with outside elements will be disabled and only dialog content will be visible to screen readers.',
    },
    onOpenChange: {
      type: 'function',
      description: 'Event handler called when the open state of the dialog changes.',
    },
  },
}

export default meta
type Story = StoryObj<typeof DropdownMenu>
export const Default: Story = {
  args: {
    modal: true,
    dir: 'ltr',
  },
  render(args) {
    return (
      <DropdownMenu {...args}>
        <DropdownMenuTrigger>
          <div className='px-2 py-1 data-[state=open]:bg-black'>
            <Button>Open</Button>
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent className='w-56'>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <User className='mr-2 h-4 w-4' />
              <span>Profile</span>
              <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CreditCard className='mr-2 h-4 w-4' />
              <span>Billing</span>
              <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className='mr-2 h-4 w-4' />
              <span>Settings</span>
              <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Keyboard className='mr-2 h-4 w-4' />
              <span>Keyboard shortcuts</span>
              <DropdownMenuShortcut>⌘K</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <Users className='mr-2 h-4 w-4' />
              <span>Team</span>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <UserPlus className='mr-2 h-4 w-4' />
                <span>Invite users</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent>
                  <DropdownMenuItem>
                    <Mail className='mr-2 h-4 w-4' />
                    <span>Email</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <MessageSquare className='mr-2 h-4 w-4' />
                    <span>Message</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <PlusCircle className='mr-2 h-4 w-4' />
                    <span>More...</span>
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
            <DropdownMenuItem>
              <Plus className='mr-2 h-4 w-4' />
              <span>New Team</span>
              <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <Github className='mr-2 h-4 w-4' />
            <span>GitHub</span>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <LifeBuoy className='mr-2 h-4 w-4' />
            <span>Support</span>
          </DropdownMenuItem>
          <DropdownMenuItem disabled>
            <Cloud className='mr-2 h-4 w-4' />
            <span>API</span>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <LogOut className='mr-2 h-4 w-4' />
            <span>Log out</span>
            <DropdownMenuShortcut className='ml-auto'>⇧⌘Q</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    )
  },
}
