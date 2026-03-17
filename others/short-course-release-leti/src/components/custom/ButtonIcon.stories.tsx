import { Meta, StoryObj } from '@storybook/react'
import { Home } from 'lucide-react'

import { ButtonIcon, variants } from './ButtonIcon'

const meta: Meta<typeof ButtonIcon> = {
  component: ButtonIcon,
  argTypes: {
    variant: {
      control: 'select',
      options: Object.keys(variants),
    },
    icon: { control: false, description: 'This is an example icon' },
  },
}

export default meta
type Story = StoryObj<typeof ButtonIcon>
export const Default: Story = {
  args: {
    size: 'md',
    variant: 'primary-neutral',
    icon: Home,
  },
  render(args) {
    return <ButtonIcon {...args} />
  },
}
