import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext()

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('skillforge-theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  const [lang, setLang] = useState(() => {
    return localStorage.getItem('skillforge-lang') || 'uz'
  })

  const [snowEnabled, setSnowEnabled] = useState(() => {
    const saved = localStorage.getItem('skillforge-snow')
    return saved !== 'false'
  })

  useEffect(() => {
    const root = document.documentElement
    if (darkMode) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    localStorage.setItem('skillforge-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  useEffect(() => {
    localStorage.setItem('skillforge-lang', lang)
  }, [lang])

  useEffect(() => {
    localStorage.setItem('skillforge-snow', snowEnabled ? 'true' : 'false')
  }, [snowEnabled])

  const toggleDark = () => setDarkMode(prev => !prev)
  const toggleSnow = () => setSnowEnabled(prev => !prev)

  return (
    <ThemeContext.Provider value={{
      darkMode,
      toggleDark,
      lang,
      setLang,
      snowEnabled,
      toggleSnow
    }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
