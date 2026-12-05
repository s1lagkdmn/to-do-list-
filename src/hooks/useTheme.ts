import { useEffect, useState } from 'react'
import { THEMES } from '../interfaces/Theme'
import type { ThemeName } from '../interfaces/Theme'

const THEME_KEY = 'todo-app:theme'

function loadTheme(): ThemeName {
  try {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved && THEMES.some((t) => t.value === saved)) return saved as ThemeName
  } catch {
    // LocalStorage kapalıysa varsayılan tema kullanılır
  }
  return 'mantar'
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeName>(() => loadTheme())

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch {
      // kaydedilemezse sorun değil
    }
  }, [theme])

  return { theme, setTheme }
}
