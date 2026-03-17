import { cn } from '@src/utils'
import { Popover, PopoverContent, PopoverTrigger } from '../Popover/Popover'
import { ForwardedRef, ReactNode, forwardRef, useState } from 'react'
import { FieldError } from 'react-hook-form'
import { Label, LabelProps } from '@new_components'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '../Command/Command'
import { Badge } from '../Badge/Badge'
import { Check, X } from 'lucide-react'
import { nanoid } from 'nanoid'
import { BlankButton } from '../Button/BlankButton'
import { produce } from 'immer'
import { CommandLoading } from 'cmdk'

type Props = {
  label?: ReactNode
  error?: FieldError
  labelProps?: LabelProps
  size?: 'sm' | 'md' | 'lg'
  id?: string
  tags?: string[]
  options: { label: string; value: string | number }[]
  onChange?: (tags: { label: string; value: string | number }[] | null) => void
  value: { label: string; value: string | number }[] | null
  loading?: boolean
} & Omit<React.TextareaHTMLAttributes<HTMLDivElement>, 'value'>

export const SkillBox = forwardRef<HTMLDivElement, Props>(
  (
    { className, label, labelProps, error, size = 'md', id, onChange, value, loading, options, ...props }: Props,
    ref,
  ) => {
    const [isOpen, setOpen] = useState(false)
    const textareaId = id

    return (
      <Popover open={isOpen} onOpenChange={setOpen}>
        <div className={cn('flex flex-col gap-[--space-1]', size === 'sm' && 'gap-[--space-x2]')}>
          {label && (
            <Label
              htmlFor={textareaId}
              variant={props.disabled ? 'disabled' : error ? 'error' : 'default'}
              size={size}
              {...labelProps}
            >
              {label}
            </Label>
          )}
          <PopoverTrigger asChild>
            <TextArea
              editorRef={ref}
              value={value}
              id={textareaId}
              size={size}
              className={className}
              isOpen={isOpen}
              onFocus={() => {
                if (!isOpen) {
                  setOpen(true)
                }
              }}
              onPaste={async (e) => {
                e.preventDefault()

                const text = (e.clipboardData.getData('text') || (await navigator.clipboard.readText())).replace(
                  /\r?\n|\r/g,
                  ' ',
                ) // remove newlines

                const selection = window.getSelection()
                if (!selection || !selection.rangeCount) return

                const range = selection.getRangeAt(0)
                range.deleteContents()

                const textNode = document.createTextNode(text)
                range.insertNode(textNode)

                // Move caret to the end of the inserted text
                range.setStartAfter(textNode)
                range.collapse(true)

                selection.removeAllRanges()
                selection.addRange(range)
              }}
              onChange={onChange}
              // onInput={(e) => {}}
              onKeyDownCapture={(e) => {
                if (e.key === 'Enter' && e.currentTarget.textContent && e.currentTarget.textContent.trim().length) {
                  e.preventDefault()
                  onChange &&
                    onChange(
                      value
                        ? produce(value, (value) => {
                            value.push({ value: nanoid(), label: e.currentTarget.textContent?.trim() || '' })
                          })
                        : value,
                    )
                  e.currentTarget.textContent = ''
                }
              }}
              {...props}
            />
          </PopoverTrigger>
        </div>
        <PopoverContent
          className='w-[calc(var(--radix-popover-trigger-width))] p-0'
          onOpenAutoFocus={(e) => e.preventDefault()}
        >
          <Command>
            <CommandInput className='h-9' />
            <CommandList>
              <CommandEmpty>No skills found.</CommandEmpty>
              {loading ? <CommandLoading /> : null}

              <CommandGroup>
                {options.map((option) => {
                  const isSelected = value?.find((item) => `${item.value}` === `${option.value}`)

                  return (
                    <CommandItem
                      // value={`${option.value}`}
                      key={option.value}
                      onSelect={() => {
                        if (onChange) {
                          if (isSelected) {
                            onChange(
                              produce(value, (draft) => {
                                const index = draft!.findIndex(
                                  (item) => String(item.value) === String(option.value),
                                )
                                if (index !== -1) draft!.splice(index, 1)
                              }),
                            )
                          } else {
                            onChange([...(value ? value : []), option])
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
    )
  },
)

const TextArea = forwardRef<
  HTMLDivElement,
  Omit<Props, 'options' | 'loading'> & {
    isOpen: boolean
    onTagsChange?: (tags: string[]) => void
    editorRef: ForwardedRef<HTMLDivElement>
  }
>(
  (
    {
      size,
      className,
      id,
      isOpen,
      onClick,
      onChange,
      onInput,
      onFocus,
      onPaste,
      onKeyDownCapture,
      value,
      editorRef,
      ...props
    },
    ref,
  ) => {
    const handleInput = (e: React.FormEvent<HTMLDivElement>) => {
      onInput && onInput(e)
    }

    return (
      <div
        ref={ref}
        className='relative flex flex-wrap items-start gap-[--space-x2] rounded-md border-2 border-[--border-muted] p-[--space-x2]'
        onClick={(e) => {
          if (onClick) !isOpen && onClick(e)
        }}
        {...props}
      >
        {value
          ? value.map((tag) => (
              <Badge key={tag.value} variant='secondary-accent'>
                <span>{tag.label}</span>
                <BlankButton
                  className={cn(
                    'icon',
                    size === 'sm' && '[&_svg]:size-[--size-14]',
                    size === 'md' && '[&_svg]:size-[--size-16]',
                    size === 'lg' && '[&_svg]:size-[--size-18]',
                  )}
                  onClick={(e) => {
                    e.stopPropagation()
                    e.preventDefault()
                    onChange &&
                      onChange(
                        produce(value, (draft) => {
                          const index = draft.findIndex((todo) => String(todo.value) === String(tag.value))
                          if (index !== -1) draft.splice(index, 1)
                        }),
                      )
                  }}
                >
                  <X />
                </BlankButton>
              </Badge>
            ))
          : null}
        <div
          ref={editorRef}
          contentEditable
          role='textbox'
          aria-multiline='true'
          spellCheck
          tabIndex={0}
          id={id}
          data-slot='div'
          onInput={handleInput}
          className={cn(
            'base-subhead min-w-[50px] flex-auto whitespace-pre-wrap break-words bg-transparent text-[--foreground-default] outline-none',
            size === 'md' && 'min-h-[40px]',
            size === 'sm' && 'min-h-[32px]',
            className,
          )}
          onFocus={onFocus}
          onKeyDownCapture={onKeyDownCapture}
          onPaste={onPaste}
        />
      </div>
    )
  },
)
