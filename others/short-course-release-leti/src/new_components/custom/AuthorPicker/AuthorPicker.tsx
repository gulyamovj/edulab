import {
  Avatar,
  AvatarGroup,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  FunctionButton,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/new_components'
import { forwardRef } from 'react'
import { CommandLoading, Command as CommandPrimitive } from 'cmdk'
import { Add } from 'iconsax-react'
import { cn } from '@/utils'
import { Check } from 'lucide-react'

type Props = {
  value: { label: string; value: string | number; src?: string }[] | null
  options: { label: string; value: string | number; src?: string }[]
  onChange: (...event: any[]) => void
  loading?: boolean
}

export const AuthorPicker = forwardRef<React.ElementRef<typeof CommandPrimitive.Input>, Props>(
  ({ value, options, onChange, loading }, ref) => {
    return (
      <>
        <AvatarGroup>
          {value?.map((selected) => (
            <Avatar key={selected.value} showTooltip src={selected?.src} bordered size='xl' fallback={selected.label} />
          ))}
        </AvatarGroup>
        <Popover>
          <PopoverTrigger asChild>
            <FunctionButton variant='primary' leftContent={<Add variant='Bold' />}>
              Add author
            </FunctionButton>
          </PopoverTrigger>
          <PopoverContent className='p-0' align='start'>
            <Command>
              <CommandInput ref={ref} placeholder='Search' />
              <CommandList>
                <CommandEmpty>No results found.</CommandEmpty>
                {loading ? <CommandLoading /> : null}
                <CommandGroup>
                  {options.map((option) => {
                    const isSelected = value?.find((item) => `${item.value}` === `${option.value}`)
                    return (
                      <CommandItem
                        value={`${option.value}`}
                        key={option.value}
                        onSelect={() => {
                          if (isSelected) {
                            const filtered = value?.filter((item) => `${item.value}` !== `${option.value}`)
                            onChange(filtered)
                          } else {
                            onChange([...(value ? value : []), option])
                          }
                        }}
                      >
                        {option.label}
                        <Check className={cn('ml-auto', isSelected ? 'opacity-100' : 'opacity-0')} />
                      </CommandItem>
                    )
                  })}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </>
    )
  },
)
