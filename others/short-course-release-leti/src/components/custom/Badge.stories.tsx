import { Meta, StoryObj } from '@storybook/react'

import { Badge, variants } from './Badge'

const meta: Meta<typeof Badge> = {
  component: Badge,
  argTypes: {
    variant: { control: 'select', options: Object.keys(variants) },
  },
}

export default meta
type Story = StoryObj<typeof Badge>
export const Default: Story = {
  args: {
    content: '',
    variant: 'primary-accent',
    size: 'sm',
  },
  render(args) {
    return <Badge {...args}>Content</Badge>
  },
}
