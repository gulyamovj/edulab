import { Label, LabelProps, Tag } from '@new_components'
import { Check, ChevronDown } from 'lucide-react'
import { cn } from '@utils'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from './components/Popover'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from './components/Command'
import { FieldError } from 'react-hook-form'
import React from 'react'

type LabelVariant = 'top' | 'floating'

export type MultipleSelectOption<T extends string | number> = {
  label: string
  value: T
  disabled?: boolean
}

type MultipleSelectFieldProps<T extends string | number> = {
  options: MultipleSelectOption<T>[]
  value: MultipleSelectOption<T>[] | null
  onChange: (options: MultipleSelectOption<T>[] | null) => void
  placeholder?: string
  searchPlaceholder?: string
  label?: string
  id?: string
  disabled?: boolean
  error?: FieldError
  labelProps?: LabelProps
  size?: 'sm' | 'md' | 'lg'
  required?: boolean
  bordered?: boolean
}

const MultipleSelectField = React.forwardRef<
  HTMLButtonElement,
  MultipleSelectFieldProps<string | number>
>(function MultipleSelectField<T extends string | number>(
  {
    value = [],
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
    size = 'md',
  }: MultipleSelectFieldProps<T>,
  ref: React.Ref<HTMLButtonElement>,
) {
  const labelVariant: LabelVariant = size === 'lg' ? 'floating' : 'top'

  const hasSelectedOptions = Array.isArray(value) && value.length > 0

  const isSelected = (option: MultipleSelectOption<T>) => {
    const selected =
      Array.isArray(value) && value.some((v) => v.value === option.value)
    return selected
  }

  const toggleOption = (option: MultipleSelectOption<T>) => {
    if (isSelected(option)) {
      const newValue =
        value?.filter((v) => v.value !== option.value) ?? null
      onChange(newValue)
    } else {
      const newValue = [...(value ?? []), option]
      onChange(newValue)
    }
  }

  const handleRemove = (item: MultipleSelectOption<T>) => {
    onChange((value ?? []).filter((v) => v.value !== item.value))
  }

  return (
    <div
      className={cn(
        'group flex flex-col',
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
          className={cn(
            'transition-colors group-focus-within:text-[--accent-default]',
            labelProps?.className,
          )}
        >
          {label}
        </Label>
      )}

      <Popover>
        <PopoverTrigger asChild>
          <button
            ref={ref}
            disabled={disabled}
            className={cn(
              'outline-none',
              'base-subhead relative flex items-start rounded-md border-2 border-transparent bg-[--background-surface-1] text-[--foreground-default] transition-all',
              'hover:border-[--accent-muted]',
              'group-focus-within:border-[--accent-muted] group-focus-within:ring-4 group-focus-within:ring-[--focus-soft] group-focus-within:ring-offset-0',
              bordered && 'border-[--border-muted]',
              error && 'border-[--error-default]',
              disabled &&
                'pointer-events-none !border-transparent bg-[--background-disabled] text-[--foreground-disabled]',
              size === 'lg' &&
                'base-paragraph-1 min-h-[--size-48] gap-[--space-x2] px-[--space-x3] py-[--space-x2]',
              size === 'md' &&
                'min-h-[--size-36] gap-[--space-x2] px-[--space-x3] py-[--space-x1-5]',
              size === 'sm' &&
                'min-h-[--size-24] gap-[--space-x1-5] px-[--space-x2] py-[--space-1]',
            )}
          >
            {hasSelectedOptions ? (
              <div className='flex flex-wrap gap-[--space-1]'>
                {value.map((item) => (
                  <Tag
                    key={item.value}
                    variant='primary'
                    size={size !== 'sm' ? 'md' : 'sm'}
                    disabled={disabled}
                    onRemove={() => handleRemove(item)}
                  >
                    {item.label}
                  </Tag>
                ))}
              </div>
            ) : (
              <span className='self-center text-[--foreground-muted]'>
                {placeholder}
              </span>
            )}

            <span
              className={cn(
                'icon ml-auto text-[--foreground-default] transition-opacity',
                disabled &&
                  'pointer-events-none text-[--foreground-disabled]',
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
            <CommandInput placeholder={searchPlaceholder} />
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandList>
              <CommandGroup>
                {options.map((option) => {
                  const selected = isSelected(option)

                  return (
                    <CommandItem
                      key={option.value}
                      onSelect={() => {
                        if (!disabled && !option.disabled) {
                          toggleOption(option)
                        }
                      }}
                      isSelected={selected}
                      disabled={option.disabled}
                    >
                      {option.label}
                      <Check
                        className={cn(
                          'ml-auto transition-opacity',
                          selected ? 'opacity-100' : 'opacity-0',
                        )}
                      />
                    </CommandItem>
                  )
                })}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  )
})

export { MultipleSelectField }
