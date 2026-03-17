'use client'

import * as CheckboxPrimitive from '@radix-ui/react-checkbox'
import { Label } from '@radix-ui/react-label'
import { Minus } from 'iconsax-react'
import { Check } from 'lucide-react'
import { ReactNode, forwardRef, useEffect } from 'react'
import { FieldError } from 'react-hook-form'

import { LabelProps } from './Label'
import { cn } from '@src/utils'

type CheckBoxProps = {
  afterChange?: (value: CheckboxPrimitive.CheckedState) => void
  beforeChange?: (value: CheckboxPrimitive.CheckedState) => void
  onUnmount?: () => void
  onChange: (value: CheckboxPrimitive.CheckedState) => void
  label?: ReactNode
  error?: FieldError
  labelProps?: LabelProps
  invalid?: boolean
  value?: boolean
  formClassName?: string
  isIndeterminate?: boolean
} & Omit<React.ComponentPropsWithRef<typeof CheckboxPrimitive.Root>, 'value'>

const CheckboxField = forwardRef<React.ElementRef<typeof CheckboxPrimitive.Root>, CheckBoxProps>((props, ref) => {
  const {
    className,
    afterChange,
    beforeChange,
    onUnmount,
    onChange,
    label,
    error,
    labelProps,
    invalid,
    name,
    value,
    id = name,
    formClassName,
    isIndeterminate,
    ...rest
  } = props

  useEffect(() => {
    if (!onChange) {
      throw new Error(`onChange must be provided to field ${name}`)
    }
    return () => {
      onUnmount && onUnmount()
    }
  }, [])

  function inputChange(value: CheckboxPrimitive.CheckedState) {
    beforeChange && beforeChange(value)
    onChange(value)
    afterChange && afterChange(value)
  }

  return (
    <div className={formClassName}>
      <div className='flex h-[--size-24] items-center gap-[--space-x2]'>
        <CheckboxPrimitive.Root
          ref={ref}
          id={id}
          checked={value}
          onCheckedChange={inputChange}
          aria-invalid={!!error || !!invalid}
          className={cn(
            'focus-contrast peer h-[--size-20] w-[--size-20] shrink-0 rounded-sm border-2 border-[--border-soft] transition-[border-color,color,background,fill]',
            'hover:border-[--accent-muted]',
            'data-[state=checked]:border-transparent data-[state=checked]:bg-[--accent-default] data-[state=checked]:text-[--accent-on-accent]',
            'data-[state=checked]:disabled:border-transparent data-[state=checked]:disabled:bg-[--background-disabled] data-[state=checked]:disabled:text-[--foreground-disabled]',
            'disabled:cursor-not-allowed disabled:border-transparent disabled:bg-[--background-disabled] disabled:text-[--foreground-disabled]',
            className,
          )}
          {...rest}
        >
          <CheckboxPrimitive.Indicator className={cn('flex items-center justify-center text-current')}>
            {isIndeterminate ? <Minus className='h-auto w-full' /> : <Check className='h-auto w-full' />}
          </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>
        {label ? (
          <Label
            {...labelProps}
            className={cn(
              labelProps?.className,
              'base-text cursor-pointer text-[--foreground-default]',
              props.disabled && 'cursor-not-allowed text-[--foreground-disabled]',
            )}
            htmlFor={id}
          >
            {label}
          </Label>
        ) : null}
      </div>
      {error ? (
        <small className='base-caption-1 inline-block text-[--error-default]'>
          {typeof error === 'string' ? error : error.message}
        </small>
      ) : null}
    </div>
  )
})
CheckboxField.displayName = CheckboxPrimitive.Root.displayName

export { CheckboxField }
