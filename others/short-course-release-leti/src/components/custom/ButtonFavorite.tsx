'use client'

import { cn } from '@src/utils'
import { Heart } from 'iconsax-react'
import * as React from 'react'

export interface ButtonFavoriteProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

const ButtonFavorite: React.FC<ButtonFavoriteProps> = ({
  className,
  ...props
}) => {
  const [isSelected, setIsSelected] = React.useState<boolean>(false)

  const handleClick = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    e.stopPropagation()
    e.preventDefault()
    setIsSelected(!isSelected)
  }

  return (
    <button
      className={cn(
        `custom-focus-contrast inline-flex h-[var(--size-36)] w-[var(--size-36)] items-center justify-center rounded-full border-2 border-[var(--background-surface-1)] bg-[var(--background-surface-3)] text-[var(--foreground-default)] transition-colors hover:bg-[var(--background-surface-4)]`,
        isSelected && 'text-[var(--error-default)]',
        className,
      )}
      onClick={handleClick}
      {...props}
    >
      <Heart variant={isSelected ? 'Bold' : 'Outline'} size={20} />
    </button>
  )
}

export { ButtonFavorite }
