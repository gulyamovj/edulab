import { Meta, StoryObj } from '@storybook/react'

import { CheckboxField } from './CheckBoxField'

const meta: Meta<typeof CheckboxField> = {
  component: CheckboxField,
  argTypes: {
    disabled: {
      control: 'boolean',
    },
    invalid: {
      control: 'boolean',
    },
    error: {
      if: { arg: 'invalid', truthy: true },
      control: 'object',
    },
  },
}

export default meta
type Story = StoryObj<typeof CheckboxField>

export const Default: Story = {
  args: {
    error: { type: 'required', message: 'Required' },
    name: 'checkbox',
  },
  render(args) {
    return <CheckboxField {...args} onChange={() => {}} label='Label' />
  },
}
