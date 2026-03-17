import { BlankButton } from '@components'
import { Eye, EyeSlash } from 'iconsax-react'
import { ChangeEvent, ReactNode, forwardRef, useEffect, useState } from 'react'
import { FieldError } from 'react-hook-form'

import { cn } from '@src/utils'
import { Label, LabelProps } from '@new_components'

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
  size?: 'sm' | 'md' | 'lg'
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'>

const PasswordInputField = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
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
      size,
      placeholder,
      required,
      ...props
    },
    ref,
  ) => {
    const [state, setState] = useState<'password' | 'text'>('password')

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
            size={size}
            variant={props.disabled ? 'disabled' : error ? 'error' : 'default'}
            className={cn(labelProps?.className)}
            htmlFor={id}
          >
            {label}
          </Label>
        ) : null}
        <div className='relative'>
          <input
            onChange={inputChange}
            type={state}
            id={id}
            aria-invalid={!!error || !!invalid}
            autoComplete='current-password'
            className={cn(
              'base-subhead inline-flex h-[--size-48] w-full items-center rounded-md border-2 border-[--border-muted] bg-[--background-surface-1] pl-[--space-x3] pr-[44px] text-[--foreground-default] placeholder:text-[--foreground-muted]',
              className,
            )}
            placeholder={!required ? placeholder : `${placeholder} *`}
            required={required}
            {...props}
            ref={ref}
          />
          <BlankButton
            className='absolute right-0 top-0 h-[--size-24] w-[--size-24] -translate-x-3 translate-y-1/2 text-[--foreground-default]'
            type='button'
            onClick={() => {
              setState((prevState) => (prevState === 'password' ? 'text' : 'password'))
            }}
          >
            {state === 'password' ? <Eye /> : <EyeSlash />}
          </BlankButton>
        </div>

        {error ? (
          <span className='base-caption-1 inline-block text-[--error-default]'>
            {typeof error === 'string' ? error : error.message}
          </span>
        ) : null}
      </div>
    )
  },
)

PasswordInputField.displayName = 'PasswordInputField'

export { PasswordInputField }
