import { Meta, StoryObj } from '@storybook/react'

import { ButtonClose } from './ButtonClose'

const meta: Meta<typeof ButtonClose> = {
  component: ButtonClose,
}

export default meta
type Story = StoryObj<typeof ButtonClose>

export const Default: Story = {
  render(args) {
    return <ButtonClose {...args} />
  },
}
