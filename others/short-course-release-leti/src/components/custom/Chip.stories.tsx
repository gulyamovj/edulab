import { Meta, StoryObj } from '@storybook/react'

import { Chip } from '@new_components'

const meta: Meta<typeof Chip> = {
  component: Chip,
  argTypes: {
    // icon: {
    //   control: 'boolean',
    // },
    // defaultPressed: {
    //   control: 'boolean',
    //   description:
    //     'The pressed state of the toggle when it is initially rendered. Use when you do not need to control its pressed state.',
    // },
    // onPressedChange: {
    //   type: 'function',
    //   description:
    //     'Event handler called when the pressed state of the toggle changes.',
    // },
    // pressed: {
    //   control: 'boolean',
    //   description:
    //     'The controlled pressed state of the toggle. Must be used in conjunction with **onPressedChange**.',
    // },
    // disabled: { control: 'boolean' },
    // variant: {
    //   control: 'select',
    //   options: Object.keys(chipVariants_tw.variant),
    // },
  },
}

export default meta
type Story = StoryObj<typeof Chip>
export const Default: Story = {
  render(args) {
    return (
      // <Chip {...args} icon={args.icon ? Danger : null}>
      <Chip {...args}>Chip</Chip>
    )
  },
}
