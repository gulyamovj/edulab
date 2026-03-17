import { Meta, StoryObj } from '@storybook/react'

// import { TabContent, TabList, TabRoot, TabTrigger } from './Tabs'
import { TabContent, TabList, TabRoot, TabTrigger } from './Tabs'

const meta: Meta<typeof TabRoot> = {
  component: TabRoot,
  subcomponents: {
    TabContent: TabContent as React.ComponentType<unknown>,
    TabList: TabList as React.ComponentType<unknown>,
    TabTrigger: TabTrigger as React.ComponentType<unknown>,
  },
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
    },
    dir: {
      control: 'select',
      options: ['ltr', 'rtl'],
    },
    activationMode: {
      control: 'select',
      options: ['automatic', 'manual'],
    },
    value: {
      control: 'text',
      description: 'The controlled value of the tab to activate. Should be used in conjunction with **onValueChange**.',
    },
  },
}

export default meta
const TabListStory: StoryObj<typeof TabList> = {
  args: {
    loop: false,
  },
  argTypes: {
    loop: {
      control: 'boolean',
    },
  },
}
const TabTriggerStory: StoryObj<typeof TabTrigger> = {
  args: {
    size: 'md',
    disabled: false,
  },
  argTypes: {
    disabled: {
      control: 'boolean',
    },
    value: {
      control: 'text',
    },
  },
}

const TabContentStory: StoryObj<typeof TabContent> = {
  args: {},
  argTypes: {
    forceMount: {
      control: 'boolean',
    },
    value: {
      control: 'text',
    },
  },
}

type Story = StoryObj<typeof TabRoot>
export const Default: Story = {
  args: {
    defaultValue: 'tab_1',
    orientation: 'horizontal',
    activationMode: 'automatic',
    onValueChange: () => {},
  },
  render(args) {
    return (
      <TabRoot {...args}>
        <TabList {...TabListStory.args}>
          <TabTrigger {...TabTriggerStory.args} value='tab_1'>
            Tab 1
          </TabTrigger>
          <TabTrigger {...TabTriggerStory.args} value='tab_2'>
            Tab 2
          </TabTrigger>
        </TabList>
        <TabContent {...TabContentStory.args} value='tab_1'>
          Content 1
        </TabContent>
        <TabContent {...TabContentStory.args} value='tab_2'>
          Content 2
        </TabContent>
      </TabRoot>
    )
  },
}
