import { Meta, StoryObj } from '@storybook/react'

import { AvatarText } from '@new_components'

const meta: Meta<typeof AvatarText> = {
  component: AvatarText,
}

export default meta
type Story = StoryObj<typeof AvatarText>
export const Default: Story = {
  args: {
    size: 'md',
    name: 'John Doe',
    subtitle: 'Subtitle',
    direction: 'vertical',
    avatarProps: { size: 'lg', title: 'E M' },
    badgeProps: { size: 'xs', content: 'Badge' },
  },
  render(args) {
    return <AvatarText {...args} />
  },
}
