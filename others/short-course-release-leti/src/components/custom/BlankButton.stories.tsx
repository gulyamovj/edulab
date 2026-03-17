import { Meta, StoryObj } from '@storybook/react'

import { BlankButton } from './BlankButton'

const meta: Meta<typeof BlankButton> = {
  component: BlankButton,
}

export default meta
type Story = StoryObj<typeof BlankButton>

export const Default: Story = {
  render(args) {
    return <BlankButton {...args}>Button</BlankButton>
  },
}
