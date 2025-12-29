'use client'

import { createClient } from '@/lib/supabase/client'
import { useEffect, useState } from 'react'

interface ThemeProviderProps {
  children: React.ReactNode
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<string>('default')

  useEffect(() => {
    const fetchTheme = async () => {
      try {
        const supabase = createClient()
        const { data: settings } = await supabase
          .from('store_settings')
          .select('theme')
          .single()

        if (settings?.theme) {
          setTheme(settings.theme)
        }
      } catch (error) {
        // If database is not configured, use default theme
        console.log('Using default theme')
      }
    }

    fetchTheme()

    // Listen for theme updates via custom event
    const handleThemeUpdate = (event: CustomEvent) => {
      if (event.detail?.theme) {
        setTheme(event.detail.theme)
      }
    }

    window.addEventListener('theme-updated', handleThemeUpdate as EventListener)

    // Listen for storage events (for cross-tab updates)
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === 'theme-update' && event.newValue) {
        setTheme(event.newValue)
      }
    }

    window.addEventListener('storage', handleStorageChange)

    return () => {
      window.removeEventListener('theme-updated', handleThemeUpdate as EventListener)
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [])

  useEffect(() => {
    // Apply theme to document
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return <>{children}</>
}
