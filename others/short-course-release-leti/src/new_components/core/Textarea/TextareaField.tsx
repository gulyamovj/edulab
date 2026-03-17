import { ReactNode, forwardRef } from 'react'
import { cn } from '@utils'
import { Label, LabelProps } from '@new_components'
import { FieldError } from 'react-hook-form'
import TextareaAutosize from 'react-textarea-autosize'

type LabelVariant = 'top' | 'floating'

type TextareaFieldProps = {
  value?: string | number
  disabled?: boolean
  label?: ReactNode
  error?: FieldError
  labelProps?: LabelProps
  size?: 'sm' | 'md' | 'lg'
  hint?: string
  required?: boolean
  placeholder?: string
  id?: string
  className?: string
  minRows?: number
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>

export const TextareaField = forwardRef<HTMLTextAreaElement, TextareaFieldProps>(
  (
    {
      className,
      label,
      labelProps,
      error,
      size = 'md',
      id,
      hint,
      required,
      disabled,
      value,
      minRows,
      placeholder,
      ...props
    }: TextareaFieldProps,
    ref,
  ) => {
    const labelVariant: LabelVariant = size === 'lg' ? 'floating' : 'top'

    return (
      <div
        className={cn('group flex flex-col', size === 'lg' && 'gap-[--space-x2]', size !== 'lg' && 'gap-[--space-1]')}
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

        <div className='relative w-full'>
          <TextareaAutosize
            className={cn(
              'resize-none outline-none transition-colors focus:outline-none',
              'hover:border-[--accent-muted]',
              'group-focus-within:ring-4 group-focus-within:ring-[--focus-soft] group-focus-within:ring-offset-0',
              'focus:border-[--accent-muted]',
              'base-subhead block w-full rounded-md border-2 border-[--border-muted] bg-[--background-surface-1] px-[--space-x3] py-[--space-x3] text-[--foreground-default]',
              'placeholder:base-subhead placeholder:text-[--foreground-muted]',
              label && labelVariant === 'floating' && 'pt-[--space-x7]',
              disabled &&
                'cursor-not-allowed border-transparent bg-[--background-disabled] text-[--foreground-disabled] hover:border-transparent',
            )}
            onChange={props.onChange}
            name={id}
            id={id}
            value={value}
            minRows={minRows ? minRows : size === 'lg' ? 4 : size === 'md' ? 3 : size === 'sm' ? 2 : 3}
            disabled={disabled}
            placeholder={placeholder}
            ref={ref}
          />
          {label && labelVariant === 'floating' && (
            <Label
              {...labelProps}
              size={size}
              required={!!required}
              variant={disabled ? 'disabled' : error ? 'error' : 'default'}
              htmlFor={id}
              className={cn(
                'transition-colors group-focus-within:text-[--accent-default]',
                'absolute left-[calc(var(--space-x3)+2px)] top-[--space-x2-5]',
                labelProps?.className,
              )}
            >
              {label}
            </Label>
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

TextareaField.displayName = 'TextareaField'
