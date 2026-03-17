import {
  Button,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  Label,
  LabelProps,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@new_components'
import { cn } from '@src/utils'
import { Check, ChevronDown } from 'lucide-react'
import { ForwardedRef, Fragment, forwardRef } from 'react'
import { FieldError } from 'react-hook-form'

export type Option<T extends string | number = string> = {
  label: string
  value: T
}

type SelectFieldProps<T extends string | number, IsMulti extends boolean = false> = {
  isMulti?: IsMulti
  value: Option<T>[] | Option<T> | null
  options: Option<T>[]
  onChange: (option: Option<T>[] | Option<T> | null) => void
  placeholder?: string
  searchPlaceholder?: string
  loading?: boolean
  label?: string
  id?: string
  disabled?: boolean
  error?: FieldError
  labelProps?: LabelProps
  size?: 'sm' | 'md' | 'lg'
}

function SelectField<T extends string | number, IsMulti extends boolean = false>(
  {
    isMulti,
    options,
    value,
    placeholder,
    searchPlaceholder,
    onChange,
    id,
    label,
    error,
    disabled,
    size = 'md',
    labelProps,
  }: SelectFieldProps<T, IsMulti>,
  _ref: ForwardedRef<HTMLDivElement>,
) {
  function isSingleG(_value: Option<T>[] | Option<T>): _value is Option<T> {
    return !isMulti
  }

  function isMultiG(_option: Option<T>[] | Option<T>): _option is Option<T>[] {
    return !!isMulti
  }

  return (
    <div className={cn('flex flex-col gap-[--space-1]', size === 'lg' && 'gap-[--space-x2]')}>
      {label && (
        <Label htmlFor={id} variant={disabled ? 'disabled' : error ? 'error' : 'default'} size={size} {...labelProps}>
          {label}
        </Label>
      )}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant='outline-neutral'
            role='combobox'
            size='lg'
            className={cn(
              'w-full justify-between',
              !value && 'text-[--foreground-soft]',
              '!text-[15px] !tracking-[-0.07px]',
            )}
            rightContent={<ChevronDown />}
          >
            <Fragment>
              {value && isMultiG(value) ? (
                value.length ? (
                  <div className='flex flex-wrap gap-1'>
                    {value.map((it) => (
                      <div
                        key={it.value}
                        className='base-caption-2 rounded bg-[--neutral-container-default] px-[--space-1] py-px text-[--foreground-default]'
                      >
                        <span className='inline-block px-[--space-0-5]'>{it.label}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <span>{placeholder}</span>
                )
              ) : value && isSingleG(value) ? (
                <span>{value.label}</span>
              ) : (
                placeholder
              )}
            </Fragment>
          </Button>
        </PopoverTrigger>

        <PopoverContent align='start' className='w-[--radix-popper-anchor-width] p-0'>
          <Command>
            <CommandInput placeholder={searchPlaceholder} />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup>
                {options.map((option) => {
                  const isSelected =
                    value && isSingleG(value)
                      ? `${value.value}` === `${option.value}`
                      : value?.find((item) => `${item.value}` === `${option.value}`)

                  return (
                    <CommandItem
                      value={`${option.value}`}
                      key={option.value}
                      onSelect={() => {
                        if (isMulti) {
                          if (isSelected) {
                            const filtered =
                              value && isMultiG(value)
                                ? value.filter((item) => `${item.value}` !== `${option.value}`)
                                : []
                            onChange(filtered)
                          } else {
                            onChange([...(value && isMultiG(value) ? value : []), option])
                          }
                        } else {
                          if (isSelected) {
                            onChange(null)
                          } else {
                            onChange(option)
                          }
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
    </div>
  )
}

const ForwardedSelectField = forwardRef(SelectField)

export { ForwardedSelectField as SelectField }
