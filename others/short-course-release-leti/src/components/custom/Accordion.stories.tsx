import { Meta, StoryObj } from '@storybook/react'

import { Accordion } from './Accordion/Accordion'
import { AccordionContent } from './Accordion/AccordionContent'
import { AccordionItem } from './Accordion/AccordionItem'
import { AccordionTrigger } from './Accordion/AccordionTrigger'

const meta: Meta<typeof Accordion> = {
  component: Accordion,
  argTypes: {
    type: {
      control: 'select',
      options: ['single', 'multiple'],
    },
  },
}

export default meta
type Story = StoryObj<typeof Accordion>

export const Single: Story = {
  args: {
    type: 'single',
    asChild: false,
  },
  render(args) {
    return (
      <Accordion {...args}>
        <AccordionItem value='item-1'>
          <AccordionTrigger>
            <div className='flex flex-col items-start justify-start gap-1'>
              <h3 className='base-headline-2 text-[var(--foreground-default)]'>
                Chapter 1 - Introduction to UI and UX Design
              </h3>
              <p className='base-subhead text-[var(--foreground-soft)]'>
                Get an introduction to UI and UX Design and the key methodologies such as Product Design Life Cycle,
                Double Diamond, and Design Thinking.
              </p>
            </div>
          </AccordionTrigger>
          <AccordionContent>Content</AccordionContent>
        </AccordionItem>
      </Accordion>
    )
  },
}
