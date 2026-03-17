import { Fragment } from 'react'
import { LangSwitcher, HeaderLogo } from '@new_components'
import { ThemeToggle } from './components/ThemeToggle'

export function LoginHeader() {
  return (
    <Fragment>
      <header className='header fixed-top flex h-[--header-height] items-center justify-between gap-[--space-x5] border-b border-[--border-muted] bg-[--background-surface-1] px-[--space-x4] lg:px-[--space-x8]'>
        <div className='header-left flex flex-grow items-center gap-[--space-x2] lg:gap-[--space-x8]'>
          <HeaderLogo maxWidth='58px' />
        </div>
        <div className='header-right flex items-center justify-end gap-[--space-x2] lg:gap-[--space-x8]'>
          <div className='flex items-center gap-[--space-x2] lg:gap-[--space-x8]'>
            <ThemeToggle />
            <LangSwitcher />
          </div>
        </div>
      </header>
    </Fragment>
  )
}
