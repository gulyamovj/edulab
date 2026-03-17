import { Meta, StoryObj } from '@storybook/react'

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from './Breadcrumbs'

const meta: Meta<typeof Breadcrumb> = {
  component: Breadcrumb,
}

export default meta
type Story = StoryObj<typeof Breadcrumb>
export const Default: Story = {
  render(args) {
    return (
      <Breadcrumb {...args} className='py-7'>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href='#!'>Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href='#!'>Design</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Introduction to UI and UX Design</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    )
  },
}
