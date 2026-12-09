'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle() {
  const [light, setLight] = useState(false)

  useEffect(() => {
    setLight(document.documentElement.dataset.theme === 'light')
  }, [])

  function toggleTheme() {
    const next = !light
    const theme = next ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    setLight(next)
    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      // The selected theme still works for the current page.
    }
  }

  return (
    <button className="theme-toggle" type="button" aria-pressed={light} aria-label="Light mode" onClick={toggleTheme}>
      {light ? <Sun size={17} /> : <Moon size={17} />}
      <span>{light ? 'Light' : 'Dark'}</span>
    </button>
  )
}
