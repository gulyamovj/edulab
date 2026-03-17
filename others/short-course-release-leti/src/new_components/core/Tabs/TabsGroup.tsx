import { cn } from '@/utils'
import { ComponentType } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@radix-ui/react-tabs'

export type TabsGroupConfig<T extends string> = Record<
  T,
  {
    title: string
    icon?: React.ReactNode
    component: ComponentType
  }
>

type TabsGroupProps<T extends string> = {
  config: TabsGroupConfig<T>
  defaultValue: T
  className?: string
}

export function TabsGroup<T extends string>({ config, defaultValue, className }: TabsGroupProps<T>) {
  const entries = Object.entries(config) as [T, TabsGroupConfig<T>[T]][]

  return (
    <Tabs
      defaultValue={defaultValue}
      orientation='vertical'
      className={cn('grid items-start gap-[--space-x6] lg:grid-cols-[256px_1fr]', className)}
    >
      <TabsList className='flex flex-col gap-[--space-0-5] overflow-hidden rounded-lg bg-[--background-surface-1] p-[--space-1]'>
        {entries.map(([key, { icon, title }]) => (
          <TabsTrigger
            key={key}
            value={key}
            className={cn(
              'base-text group flex h-[--size-48] w-full items-center justify-start gap-[--space-x2] rounded-md px-[--space-x3] transition-colors',
              'focus:outline-none focus:ring-0',
              'data-[state=inactive]:bg-transparent data-[state=inactive]:text-[--foreground-default]',
              'data-[state=active]:bg-[--accent-default] data-[state=active]:text-[--accent-on-accent]',
              'data-[state=inactive]:hover:bg-[--neutral-container-soft]',
            )}
          >
            {icon && (
              <span
                className={cn(
                  'size-[--size-24] flex-shrink-0 transition-colors',
                  'group-data-[state=active]:text-[--accent-on-accent]',
                  'group-data-[state=inactive]:text-[--foreground-muted]',
                  'group-hover:group-data-[state=inactive]:text-[--foreground-muted]',
                )}
              >
                {icon}
              </span>
            )}

            {title}
          </TabsTrigger>
        ))}
      </TabsList>

      <div>
        {entries.map(([key, { component: Component }]) => (
          <TabsContent key={key} value={key} className='focus:outline-none focus:ring-0'>
            <Component />
          </TabsContent>
        ))}
      </div>
    </Tabs>
  )
}
