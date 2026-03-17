import { cn } from '@utils'
import { Meta, StoryObj } from '@storybook/react'

import { RadioIndicator, RadioItem, RadioRoot } from './RadioField'

const meta: Meta<typeof RadioRoot> = {
  component: RadioRoot,
  args: {
    disabled: false,
  },
  argTypes: {
    disabled: {
      control: 'boolean',
    },
  },
}

export default meta
type Story = StoryObj<typeof RadioRoot>
export const Default: Story = {
  render(args) {
    return (
      <form>
        <RadioRoot
          {...args}
          defaultValue='default'
          className='flex flex-col gap-2.5'
          aria-label='View density'
        >
          <div className='flex items-center gap-2'>
            <RadioItem value='default' id='r1'>
              <RadioIndicator />
            </RadioItem>
            <label
              className={cn(
                'base-text text-[var(--foreground-default)]',
                args.disabled && 'text-[var(--foreground-disabled)]',
              )}
              htmlFor='r1'
            >
              Default
            </label>
          </div>
          <div className='flex items-center gap-2'>
            <RadioItem value='comfortable' id='r2'>
              <RadioIndicator />
            </RadioItem>
            <label
              className={cn(
                'base-text text-[var(--foreground-default)]',
                args.disabled && 'text-[var(--foreground-disabled)]',
              )}
              htmlFor='r2'
            >
              Comfortable
            </label>
          </div>
          <div className='flex items-center gap-2'>
            <RadioItem value='compact' id='r3'>
              <RadioIndicator />
            </RadioItem>
            <label
              className={cn(
                'base-text text-[var(--foreground-default)]',
                args.disabled && 'text-[var(--foreground-disabled)]',
              )}
              htmlFor='r3'
            >
              Compact
            </label>
          </div>
        </RadioRoot>
      </form>
    )
  },
}
