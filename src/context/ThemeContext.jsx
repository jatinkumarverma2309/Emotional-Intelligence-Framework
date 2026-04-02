import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react'

const ThemeContext = createContext(null)

const THEMES = {
  DARK: 'dark',
  LIGHT: 'light',
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    // Check localStorage first
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('ei-theme')
      if (saved) return saved
      // Check system preference
      if (window.matchMedia('(prefers-color-scheme: light)').matches) {
        return THEMES.LIGHT
      }
    }
    return THEMES.DARK
  })

  // Apply theme to document
  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme', theme)
    localStorage.setItem('ei-theme', theme)
    
    // Update meta theme-color
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.content = theme === THEMES.DARK ? '#1a1625' : '#fff5f7'
    }
  }, [theme])

  // Listen for system preference changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: light)')
    const handleChange = (e) => {
      const saved = localStorage.getItem('ei-theme')
      if (!saved) {
        setTheme(e.matches ? THEMES.LIGHT : THEMES.DARK)
      }
    }
    
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK))
  }, [])

  const isDark = theme === THEMES.DARK

  const value = useMemo(() => ({
    theme,
    isDark,
    toggleTheme,
    THEMES,
  }), [theme, isDark, toggleTheme])

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

export { THEMES }
