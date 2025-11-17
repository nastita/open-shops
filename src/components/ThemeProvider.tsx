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
  }, [])

  useEffect(() => {
    // Apply theme to document
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return <>{children}</>
}
