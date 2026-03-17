import * as RadioGroupPrimitive from '@radix-ui/react-radio-group'

import { cn } from '@src/utils'
import { forwardRef, useEffect } from 'react'

const RadioField = forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root> & {
    size?: 'sm' | 'md'
    variant?: 'primary' | 'secondary'
    direction?: 'horizontal' | 'vertical'
    options: { value: string | number; label?: string }[]
    onChange: (value: string) => void
    afterChange?: (value: string) => void
    beforeChange?: (value: string) => void
    onUnmount?: () => void
    value?: string
    disabled?: boolean
  }
>(
  (
    {
      className,
      options,
      value: formValue,
      beforeChange,
      onChange,
      afterChange,
      onUnmount,
      size = 'md',
      variant = 'primary',
      direction = 'horizontal',
      disabled = false,
      ...props
    },
    ref,
  ) => {
    useEffect(() => {
      if (!onChange) {
        throw new Error(`onChange must be provided to field RadioField`)
      }
      return () => {
        onUnmount && onUnmount()
      }
    }, [])

    const inputChange = (value: string) => {
      beforeChange && beforeChange(value)
      onChange(value)
      afterChange && afterChange(value)
    }

    return (
      <RadioGroupPrimitive.Root
        onValueChange={inputChange}
        value={formValue}
        disabled={disabled}
        className={cn(
          'flex',
          direction === 'horizontal' && 'flex-row items-center justify-start gap-[--space-x4]',
          direction === 'vertical' && 'flex-col items-start justify-center gap-[--space-x3]',
          className,
        )}
        {...props}
        ref={ref}
      >
        {options.map(({ label, value }) => (
          <label
            key={value}
            className={cn(
              'group flex cursor-pointer items-center gap-[--space-x2]',
              disabled && 'pointer-events-none cursor-not-allowed',
            )}
          >
            <RadioGroupPrimitive.Item
              id={`option-${value}`}
              value={`${value}`}
              className={cn(
                'focus-contrast relative flex shrink-0 items-center justify-center rounded-full border-2 transition-colors',

                'data-[state=unchecked]:border-[--border-soft] data-[state=unchecked]:bg-transparent',
                'data-[state=unchecked]:group-hover:border-[--accent-muted] data-[state=unchecked]:group-hover:bg-transparent',

                size === 'md' && 'h-[22px] w-[22px]',
                size === 'sm' && 'h-[18px] w-[18px]',

                variant === 'primary' &&
                  'data-[state=checked]:border-transparent data-[state=checked]:bg-[--accent-default] data-[state=checked]:group-hover:bg-[--accent-hover]',

                variant === 'primary' &&
                  disabled &&
                  'data-[state=checked]:border-transparent data-[state=unchecked]:border-transparent data-[state=checked]:bg-[--background-disabled] data-[state=unchecked]:bg-[--background-disabled]',

                variant === 'secondary' &&
                  'data-[state=checked]:border-[--accent-default] data-[state=checked]:bg-transparent data-[state=checked]:hover:border-[--accent-hover]',

                disabled &&
                  'data-[state=checked]:border-transparent data-[state=unchecked]:border-transparent data-[state=checked]:bg-[--background-disabled] data-[state=unchecked]:bg-[--background-disabled]',
                disabled && '',
              )}
            >
              <RadioGroupPrimitive.Indicator
                className={cn(
                  'block aspect-square rounded-full transition-colors',
                  'data-[state=unchecked]:bg-transparent',

                  size === 'md' && 'h-[8px] w-[8px]',
                  size === 'sm' && 'h-[6px] w-[6px]',

                  variant === 'primary' && 'data-[state=checked]:bg-[--accent-on-accent]',
                  variant === 'secondary' && 'data-[state=checked]:bg-[--foreground-default]',

                  disabled && 'data-[state=checked]:bg-[--foreground-disabled]',
                )}
              />
            </RadioGroupPrimitive.Item>
            <span
              className={cn(
                'text-[--foreground-default]',
                size === 'md' && 'base-text',
                size === 'sm' && 'base-paragraph-2',
                disabled && 'text-[--foreground-disabled]',
              )}
            >
              {label}
            </span>
          </label>
        ))}
      </RadioGroupPrimitive.Root>
    )
  },
)

RadioField.displayName = 'RadioField'

export { RadioField }
