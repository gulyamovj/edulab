import { ChevronDownLinear } from '@/assets/icons'
import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/new_components'
import { useTranslation } from 'react-i18next'
import { LOCALE } from '@constants/locales'
import { EngFlag, UzbFlag } from './flags'
import { Check } from 'lucide-react'

export function LangSwitcher() {
  const {
    t,
    i18n: { changeLanguage, language },
  } = useTranslation()

  const LANG_CONFIG = {
    [LOCALE.en]: {
      label: t('english'),
      flag: EngFlag,
    },
    [LOCALE.uz]: {
      label: t('uzbek'),
      flag: UzbFlag,
    },
    //[LOCALE.ru]: {
    //  label: t('russian'),
    //  flag: RusFlag,
    //},
  } as const

  const currentLang = LANG_CONFIG[language as keyof typeof LANG_CONFIG] ?? LANG_CONFIG[LOCALE.en]

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          className='group'
          size='md'
          variant='ghost-neutral'
          leftContent={<currentLang.flag />}
          rightContent={
            <ChevronDownLinear className='transition-transform duration-200 ease-out group-data-[state=open]:-rotate-180' />
          }
        >
          <span className='hidden lg:block'>{currentLang.label}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end'>
        {Object.entries(LANG_CONFIG).map(([lang, { label, flag: Flag }]) => {
          const isActive = language === lang

          return (
            <DropdownMenuItem
              key={lang}
              aria-selected={isActive}
              disabled={isActive}
              onClick={() => changeLanguage(lang)}
              className='flex items-center justify-between gap-[--space-x2]'
            >
              <div className='flex items-center gap-[--space-x2]'>
                <Flag />
                <span>{label}</span>
              </div>

              {isActive && (
                <span className='icon text-current'>
                  <Check size={20} />
                </span>
              )}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
