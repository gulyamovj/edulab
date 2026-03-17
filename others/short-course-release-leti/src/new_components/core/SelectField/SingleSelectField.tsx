import { Label, LabelProps, Loader } from '@new_components'
import { Check, ChevronDown } from 'lucide-react'
import { cn } from '@utils'
import { Popover, PopoverContent, PopoverTrigger } from './components/Popover'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from './components/Command'
import { FieldError } from 'react-hook-form'
import React from 'react'

type LabelVariant = 'top' | 'floating'

export type SingleSelectOption<T extends string | number> = {
  label: string
  value: T
  disabled?: boolean
}

type SingleSelectFieldProps<T extends string | number> = {
  options: SingleSelectOption<T>[]
  value: SingleSelectOption<T> | null
  onChange: (option: SingleSelectOption<T> | null) => void
  placeholder?: string
  searchPlaceholder?: string
  label?: string
  id?: string
  disabled?: boolean
  error?: FieldError
  loading?: boolean
  labelProps?: LabelProps
  size?: 'sm' | 'md' | 'lg'
  required?: boolean
  bordered?: boolean
}

const SingleSelectField = React.forwardRef<HTMLButtonElement, SingleSelectFieldProps<string | number>>(
  function SingleSelectField<T extends string | number>(
    {
      value,
      onChange,
      options,
      placeholder,
      searchPlaceholder,
      label,
      id,
      disabled,
      labelProps,
      required,
      bordered = true,
      error,
      loading,
      size = 'md',
    }: SingleSelectFieldProps<T>,
    ref: React.Ref<HTMLButtonElement>,
  ) {
    const labelVariant: LabelVariant = size === 'lg' ? 'floating' : 'top'
    const [open, setOpen] = React.useState(false)
    return (
      <div
        className={cn(
          'group flex w-full flex-col',
          size === 'lg' && 'gap-[--space-x2]',
          size !== 'lg' && 'gap-[--space-1]',
        )}
      >
        {label && labelVariant === 'top' && (
          <Label
            {...labelProps}
            size={size}
            required={!!required}
            variant={disabled ? 'disabled' : error ? 'error' : 'default'}
            htmlFor={id}
            className={cn('transition-colors group-focus-within:text-[--accent-default]', labelProps?.className)}
          >
            {label}
          </Label>
        )}

        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <button
              ref={ref}
              disabled={disabled}
              onClick={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
              className={cn(
                'outline-none',
                'base-subhead relative flex items-center rounded-md border-2 border-transparent bg-[--background-surface-1] text-[--foreground-default] transition-all',
                'hover:border-[--accent-muted]',
                'group-focus-within:border-[--accent-muted] group-focus-within:ring-4 group-focus-within:ring-[--focus-soft] group-focus-within:ring-offset-0',
                bordered && 'border-[--border-muted]',
                error && 'border-[--error-default]',
                disabled &&
                  'pointer-events-none !border-transparent bg-[--background-disabled] text-[--foreground-disabled]',
                size === 'lg' && 'base-paragraph-1 h-[--size-48] gap-[--space-x2] px-[--space-x3]',
                size === 'md' && 'h-[--size-36] gap-[--space-x2] px-[--space-x3]',
                size === 'sm' && 'h-[--size-24] gap-[--space-x1-5] px-[--space-x2]',
              )}
            >
              {value ? (
                <span className='truncate'>{value.label}</span>
              ) : (
                <span className='text-[--foreground-muted]'>{placeholder}</span>
              )}
              <span
                className={cn(
                  'icon ml-auto text-[--foreground-default] transition-opacity',
                  disabled && 'pointer-events-none text-[--foreground-disabled]',
                  size === 'lg' && '[&_svg]:size-[--size-24]',
                  size === 'md' && '[&_svg]:size-[--size-20]',
                  size === 'sm' && '[&_svg]:size-[--size-16]',
                )}
              >
                <ChevronDown />
              </span>
            </button>
          </PopoverTrigger>
          <PopoverContent side='bottom'>
            <Command>
              <CommandInput placeholder={searchPlaceholder} onPointerDown={(e) => e.stopPropagation()} />
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandList
                className='max-h-[240px]'
                onPointerDown={(e) => e.stopPropagation()}
                onWheel={(e) => e.stopPropagation()}
              >
                <CommandGroup>
                  {loading ? (
                    <Loader size='sm' variant='primary' />
                  ) : (
                    options.map((option) => {
                      const isSelected = value?.value === option.value

                      return (
                        <CommandItem
                          key={option.value}
                          onSelect={() => {
                            if (!disabled) {
                              onChange(option)
                              setOpen(false)
                            }
                          }}
                          isSelected={isSelected}
                          disabled={option.disabled}
                        >
                          {option.label}
                          <Check
                            className={cn('ml-auto transition-opacity', isSelected ? 'opacity-100' : 'opacity-0')}
                          />
                        </CommandItem>
                      )
                    })
                  )}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </div>
    )
  },
)

export { SingleSelectField }
