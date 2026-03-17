import { ChangeEvent, ReactNode, forwardRef, useEffect } from 'react'
import { FieldError } from 'react-hook-form'

import { Label, LabelProps } from './Label'
import { cn } from '@src/utils'

type InputProps = {
  afterChange?: (value: string | number, e: ChangeEvent<HTMLInputElement>) => void
  beforeChange?: (value: string | number, e: ChangeEvent<HTMLInputElement>) => void
  normalize?: (
    e: ChangeEvent<HTMLInputElement>,
    inputChange: (value: string | number, e: ChangeEvent<HTMLInputElement>) => void,
  ) => void
  onUnmount?: () => void
  onChange: (e: ChangeEvent<HTMLInputElement> | string | number) => void
  label?: ReactNode
  error?: FieldError
  labelProps?: LabelProps
  invalid?: boolean
  formClassNames?: string
} & React.InputHTMLAttributes<HTMLInputElement>

const InputField = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type,
      onUnmount,
      afterChange,
      beforeChange,
      name,
      onChange,
      normalize,
      label,
      error,
      invalid,
      labelProps,
      id = name,
      formClassNames,
      ...props
    },
    ref,
  ) => {
    useEffect(() => {
      if (!onChange) {
        throw new Error(`onChange must be provided to field ${name}`)
      }
      return () => {
        onUnmount && onUnmount()
      }
    }, [])

    function change(value: string | number, e: ChangeEvent<HTMLInputElement>) {
      beforeChange && beforeChange(value, e)
      onChange(value)
      afterChange && afterChange(value, e)
    }

    function inputChange(e: ChangeEvent<HTMLInputElement>) {
      if (normalize) {
        normalize(e, change)
      } else {
        change(e.target.value, e)
      }
    }

    return (
      <div className={cn('flex flex-col gap-[--space-1]', formClassNames)}>
        {label ? (
          <Label
            {...labelProps}
            size={labelProps?.size}
            className={cn('base-paragraph-1 text-[--foreground-soft]', labelProps?.className)}
            htmlFor={id}
          >
            {label}
          </Label>
        ) : null}

        <input
          onChange={inputChange}
          type={type}
          id={id}
          aria-invalid={!!error || !!invalid}
          className={cn(
            'base-subhead inline-flex h-[--size-48] w-full items-center rounded-md border-2 border-[--border-muted] bg-[--background-surface-1] px-3 text-[--foreground-default] placeholder:text-[--foreground-muted]',
            className,
          )}
          {...props}
          ref={ref}
        />
        {error ? (
          <span className='base-caption-1 inline-block text-[--error-default]'>
            {typeof error === 'string' ? error : error.message}
          </span>
        ) : null}
      </div>
    )
  },
)

InputField.displayName = 'InputField'

export default InputField
