import { Meta, StoryObj } from '@storybook/react'

import { Progress } from './Progress'

const meta: Meta<typeof Progress> = {
  component: Progress,
  argTypes: {
    max: {
      control: 'number',
    },
    getValueLabel: {
      control: false,
      type: 'function',
      description: `A function to get the accessible label text representing the current value in a human-readable format. If not provided, the value label will be read as the numeric value as a percentage of the max value.
      
    (value: number, max: number) => string
      `,
    },
  },
}

export default meta
type Story = StoryObj<typeof Progress>
export const Default: Story = {
  args: {
    value: 69,
  },
  render(args) {
    return <Progress {...args} />
  },
}
