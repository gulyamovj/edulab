import { Meta, StoryObj } from '@storybook/react'

import { Tag, variants_tw } from './Tag'

const meta: Meta<typeof Tag> = {
  component: Tag,
  argTypes: {
    disabled: { control: 'boolean' },
    variant: {
      control: 'select',
      options: Object.keys(variants_tw.variant),
    },
  },
}

export default meta
type Story = StoryObj<typeof Tag>
export const Default: Story = {
  render(args) {
    return <Tag {...args}>Tag</Tag>
  },
}
