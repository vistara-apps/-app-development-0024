import React from 'react'
import { useTheme } from '../../contexts/ThemeContext'
import { Sun, Moon } from 'lucide-react'
import { cn } from '../../lib/utils'

export function ThemeToggle({ className }) {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "p-2 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-primary",
        theme === 'dark' 
          ? "bg-muted-dark text-muted-foreground-dark hover:text-gray-100" 
          : "bg-muted text-muted-foreground hover:text-gray-900",
        className
      )}
      aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      {theme === 'dark' ? (
        <Sun className="h-5 w-5" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
    </button>
  )
}

