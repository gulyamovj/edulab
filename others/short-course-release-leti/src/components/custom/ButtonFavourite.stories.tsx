import { Meta, StoryObj } from '@storybook/react'

import { ButtonFavorite } from './ButtonFavorite'

const meta: Meta<typeof ButtonFavorite> = {
  component: ButtonFavorite,
}

export default meta
type Story = StoryObj<typeof ButtonFavorite>
export const Default: Story = {
  render(args) {
    return <ButtonFavorite {...args} />
  },
}
