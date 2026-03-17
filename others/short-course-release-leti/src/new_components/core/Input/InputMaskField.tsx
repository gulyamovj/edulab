import { ChangeEvent, ReactNode, forwardRef, useEffect } from 'react'
import { FieldError } from 'react-hook-form'
import InputMask, { Props } from 'react-input-mask'
import { Label, LabelProps } from '@new_components'
import { cn } from '@utils'

type LabelVariant = 'top' | 'floating'

type InputMaskProps = {
  afterChange?: (value: string | number, e: ChangeEvent<HTMLInputElement>) => void
  beforeChange?: (value: string | number, e: ChangeEvent<HTMLInputElement>) => void
  normalize?: (
    e: ChangeEvent<HTMLInputElement>,
    inputChange: (value: string | number, e: ChangeEvent<HTMLInputElement>) => void,
  ) => void
  onUnmount?: () => void
  onChange: (e: ChangeEvent<HTMLInputElement> | string | number) => void
  value?: string | number
  label?: ReactNode
  error?: FieldError
  labelProps?: LabelProps
  invalid?: boolean
  size?: 'sm' | 'md' | 'lg'
  bordered?: boolean
  disabled?: boolean
  hint?: string
  formClassNames?: string
  placeholder?: string
  leftContent?: React.ReactNode
  rightContent?: React.ReactNode
} & Omit<Props, 'size'>

const InputMaskField = forwardRef<HTMLInputElement, InputMaskProps>(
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
      value,
      error,
      invalid,
      labelProps,
      id = name,
      formClassNames,
      leftContent,
      rightContent,
      placeholder = '+(___) __-___-____',
      mask = '+(999) 99-999-9999',
      maskChar = '_',
      size = 'md',
      hint,
      bordered,
      required,
      disabled,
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

    const labelVariant: LabelVariant = size === 'lg' ? 'floating' : 'top'

    return (
      <div
        className={cn(
          'group flex flex-col',
          size === 'lg' && 'gap-[--space-x2]',
          size !== 'lg' && 'gap-[--space-1]',
          formClassNames,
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

        <div
          className={cn(
            'relative flex items-center rounded-md border-2 border-transparent bg-[--background-surface-1] transition-all',
            'hover:border-[--accent-muted]',
            'group-focus-within:border-[--accent-muted] group-focus-within:ring-4 group-focus-within:ring-[--focus-soft] group-focus-within:ring-offset-0',
            bordered && 'border-[--border-muted]',
            error && 'border-[--error-default]',
            disabled && '!border-transparent bg-[--background-disabled] text-[--foreground-disabled]',
            size === 'lg' && 'h-[--size-48] gap-[--space-x2] px-[--space-x3]',
            size === 'md' && 'h-[--size-36] gap-[--space-x2] px-[--space-x3]',
            size === 'sm' && 'h-[--size-24] gap-[--space-x1-5] px-[--space-x2]',
            className,
          )}
        >
          {leftContent && (
            <div
              className={cn(
                'inline-flex shrink-0 items-center justify-center text-[--foreground-default]',
                disabled && 'pointer-events-none text-[--foreground-disabled]',
              )}
            >
              {leftContent}
            </div>
          )}

          <div className='relative flex w-full items-center'>
            <InputMask
              id={id}
              value={value ?? ''}
              name={name}
              type={type}
              onChange={inputChange}
              placeholder={label && labelVariant === 'floating' ? ' ' : placeholder}
              disabled={disabled}
              className={cn(
                'peer w-full border-none bg-transparent p-0 outline-none focus:ring-0',
                'base-subhead text-[--foreground-default] placeholder:text-[--foreground-muted]',
                'placeholder:pointer-events-none',
                disabled && 'pointer-events-none text-[--foreground-disabled]',
                label && labelVariant === 'floating' && 'pb-[8px] pt-[22px]',
              )}
              mask={mask}
              maskChar={maskChar}
              autoComplete='off'
              inputMode='tel'
              {...props}
              inputRef={ref}
            />

            {label && labelVariant === 'floating' && (
              <Label
                size={size}
                required={!!required}
                variant={disabled ? 'disabled' : error ? 'error' : 'default'}
                htmlFor={id}
                className={cn(
                  'pointer-events-none absolute left-0 z-10 origin-left transform transition-all',
                  'top-[50%] -translate-y-1/2',
                  'peer-placeholder-shown:scale-100',
                  'peer-focus:top-[4px] peer-focus:translate-y-0 peer-focus:scale-[0.7] peer-focus:text-[--accent-default]',
                  value && '!top-[4px] !translate-y-0 !scale-[0.7]',
                )}
              >
                {label}
              </Label>
            )}
          </div>

          {rightContent && (
            <div
              className={cn(
                'inline-flex shrink-0 items-center justify-center text-[--foreground-default]',
                disabled && 'pointer-events-none text-[--foreground-disabled]',
              )}
            >
              {rightContent}
            </div>
          )}
        </div>

        {hint && <small className='base-caption-1 text-[--foreground-muted]'>{hint}</small>}

        {error && (
          <small className='base-caption-1 text-[--error-default]'>
            {typeof error === 'string' ? error : error.message}
          </small>
        )}
      </div>
    )
  },
)

InputMaskField.displayName = 'InputMaskField'

export { InputMaskField }
