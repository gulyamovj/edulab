import { createSignal } from '@src/utils'
import { includes } from 'ramda'
import { PropsWithChildren, useContext, useEffect } from 'react'
import { createContext } from 'react'

const themeFromStorage = localStorage.getItem('theme')

export const themeSignal = createSignal(
  themeFromStorage === 'dark' || themeFromStorage === 'light' ? themeFromStorage : 'light', // по умолчанию light, можно изменить на 'dark' при необходимости
)

export function toggleTheme(value?: 'light' | 'dark') {
  if (value && includes(value, ['light', 'dark'])) {
    themeSignal.value = value
    localStorage.setItem('theme', value)
  } else {
    const prevValue = themeSignal.getValue()
    const newValue = prevValue === 'dark' ? 'light' : 'dark'
    themeSignal.value = newValue
    localStorage.setItem('theme', newValue)
  }

  if (themeSignal.getValue() === 'light') {
    document.documentElement.classList.remove('dark')
  } else {
    document.documentElement.classList.add('dark')
  }
}

export const ThemeContext = createContext(themeSignal)
export const ThemeUpdaterContext = createContext(toggleTheme)

const ThemeProvider = ({ children }: PropsWithChildren) => {
  useEffect(() => {
    const stored = localStorage.getItem('theme')
    if (stored === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [])

  return (
    <ThemeContext.Provider value={themeSignal}>
      <ThemeUpdaterContext.Provider value={toggleTheme}>{children}</ThemeUpdaterContext.Provider>
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const theme = useContext(ThemeContext)
  if (typeof theme === 'undefined') {
    throw new Error('ThemeContext must be used within a ThemeContextProvider')
  }
  return theme
}

export const useThemeUpdater = () => {
  const themeUpdater = useContext(ThemeUpdaterContext)
  if (typeof themeUpdater === 'undefined') {
    throw new Error('ThemeContext must be used within a ThemeUpdaterContextProvider')
  }
  return themeUpdater
}

export default ThemeProvider
