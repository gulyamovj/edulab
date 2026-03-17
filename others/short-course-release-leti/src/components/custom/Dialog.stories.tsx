import { Google } from '@assets/icons'
import { DialogTitle } from '@radix-ui/react-dialog'
import { Meta, StoryObj } from '@storybook/react'

import { InputField, PasswordInputField } from '../form-inputs'
import { BlankButton } from './BlankButton'
import { Button } from './Button'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTrigger,
} from './Dialog'

const meta: Meta<typeof Dialog> = {
  component: Dialog,
  argTypes: {
    open: {
      type: 'boolean',
      control: false,
      description:
        'The controlled open state of the dialog. Must be used in conjunction with **onOpenChange**.',
    },
    defaultOpen: {
      type: 'boolean',
    },
    modal: {
      type: 'boolean',
      description:
        'The modality of the dialog. When set to **true**, interaction with outside elements will be disabled and only dialog content will be visible to screen readers.',
    },
    onOpenChange: {
      type: 'function',
      description:
        'Event handler called when the open state of the dialog changes.',
    },
  },
}

export default meta
type Story = StoryObj<typeof Dialog>
export const Default: Story = {
  render(args) {
    return (
      <Dialog {...args}>
        <DialogTrigger asChild>
          <Button>Open</Button>
        </DialogTrigger>
        <DialogContent
          size='sm'
          className='flex w-full flex-col gap-6 rounded-lg bg-[var(--background-surface-1)] p-8'
        >
          <DialogHeader>Header</DialogHeader>
          <DialogTitle>Title</DialogTitle>
          <div className='flex flex-col items-center gap-3 text-center'>
            <h2 className='base-accent-title-2 text-[var(--foreground-default)]'>
              Welcome back
            </h2>
          </div>

          <form
            className='flex flex-col gap-4'
            onSubmit={(e) => e.preventDefault()}
          >
            <InputField
              type='text'
              onChange={() => {}}
              placeholder='Email or Phone number'
            />
            <div>
              <PasswordInputField onChange={() => {}} placeholder='Password' />
              <div className='flex justify-end py-2'>
                <BlankButton className='base-paragraph-2 text-[var(--accent-default)]'>
                  Forgot password
                </BlankButton>
              </div>
            </div>

            <Button
              type='button'
              size='lg'
              variant='primary-accent'
              className='w-full'
            >
              Sign in
            </Button>
            <div className='base-paragraph-1 flex items-center py-2 uppercase text-[var(--foreground-muted)] before:me-1.5 before:flex-1 before:border-t before:border-[var(--border-muted)] after:ms-1.5 after:flex-1 after:border-t after:border-[var(--border-muted)]'>
              or
            </div>

            <Button
              type='button'
              leftIcon={Google}
              size='lg'
              variant='secondary-neutral'
              className='w-full'
            >
              Continue with Google
            </Button>
          </form>
          <DialogFooter>Footer</DialogFooter>
        </DialogContent>
      </Dialog>
    )
  },
}
