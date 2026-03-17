import { Meta, StoryObj } from '@storybook/react'

import { Button, buttonVariant_tw } from './Button'

const meta: Meta<typeof Button> = {
  component: Button,
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: Object.keys(buttonVariant_tw),
    },
    leftIcon: {
      control: 'text',
    },
    rightIcon: {
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof Button>
export const PrimaryAccent: Story = {
  args: {
    variant: 'primary-accent',
  },
  render(args) {
    return <Button {...args}>Button</Button>
  },
}
