import { LOCALE } from '@constants/locales'

export const STORAGE_LANGUAGE = 'lang'
export const STORAGE_LANGUAGE_OPTION = 'selected_lang'

const DEFAULT_LANGUAGE = LOCALE.en
const DEFAULT_LANGUAGE_OPTION = { label: 'En' as const, value: LOCALE.en as const }

export const getLanguage = () => {
  const storageLanguage = localStorage.getItem(STORAGE_LANGUAGE) as LOCALE

  return storageLanguage ? LOCALE[storageLanguage] : DEFAULT_LANGUAGE
}

export const getLanguageOption = (): {
  label: string
  value: string
} | null => {
  try {
    const languageOption = localStorage.getItem(STORAGE_LANGUAGE_OPTION)
    if (languageOption) {
      return JSON.parse(languageOption)
    }
  } catch (e) {
    console.error('Could retrieve selected locale: ', e)
  }
  return DEFAULT_LANGUAGE_OPTION
}

export const setLanguageOption = (option: string) => {
  localStorage.setItem(STORAGE_LANGUAGE_OPTION, option)
}

export const removeLanguageOption = () => {
  localStorage.removeItem(STORAGE_LANGUAGE_OPTION)
}

export const setLanguage = (lang: LOCALE) => {
  localStorage.setItem(STORAGE_LANGUAGE, lang)
}

export const removeLanguage = () => {
  localStorage.removeItem(STORAGE_LANGUAGE)
}
