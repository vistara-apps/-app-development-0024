import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { cn } from '../lib/utils'
import { ThemeToggle } from './ui/ThemeToggle'
import { 
  Home, 
  Search, 
  BookOpen, 
  BarChart3, 
  Settings,
  Bot,
  Menu,
  X
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Robot Advisor', href: '/advisor', icon: Search },
  { name: 'Workflow Guide', href: '/workflow', icon: BookOpen },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Settings', href: '/settings', icon: Settings },
]

export function Layout({ children }) {
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <div className="flex h-screen">
        {/* Mobile header */}
        <div className="md:hidden fixed top-0 left-0 right-0 z-30 bg-surface border-b border-border">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center">
              <Bot className="h-7 w-7 text-primary" />
              <span className="ml-2 text-lg font-semibold text-gray-900 dark:text-gray-100">RoboBench</span>
            </div>
            <div className="flex items-center space-x-2">
              <ThemeToggle />
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-md text-gray-500 hover:text-gray-900 hover:bg-muted focus:outline-none focus:ring-2 focus:ring-primary"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              >
                {mobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu overlay */}
        {mobileMenuOpen && (
          <div 
            className="md:hidden fixed inset-0 z-20 bg-black bg-opacity-25"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Sidebar for desktop and mobile */}
        <div 
          className={cn(
            "fixed inset-y-0 left-0 z-20 transform transition duration-300 ease-in-out",
            "md:relative md:translate-x-0 md:w-64 md:flex md:flex-col",
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className="flex flex-col flex-grow pt-5 bg-surface border-r border-border overflow-y-auto h-full">
            <div className="flex items-center justify-between flex-shrink-0 px-4 md:px-6">
              <div className="flex items-center">
                <Bot className="h-8 w-8 text-primary" />
                <span className="ml-2 text-display text-gray-900 dark:text-gray-100">RoboBench</span>
              </div>
              <div className="hidden md:block">
                <ThemeToggle />
              </div>
            </div>
            <div className="mt-8 flex-grow flex flex-col">
              <nav className="flex-1 px-4 space-y-2">
                {navigation.map((item) => {
                  const isActive = location.pathname === item.href
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        isActive
                          ? 'bg-muted text-primary'
                          : 'text-muted-foreground hover:bg-muted hover:text-gray-900',
                        'group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors'
                      )}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      <item.icon
                        className={cn(
                          isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-gray-900',
                          'mr-3 flex-shrink-0 h-5 w-5'
                        )}
                        aria-hidden="true"
                      />
                      {item.name}
                    </Link>
                  )
                })}
              </nav>
            </div>
          </div>
        </div>

        {/* Mobile bottom navigation */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-surface border-t border-border">
          <div className="flex justify-around">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "flex flex-col items-center py-2 px-1",
                    isActive ? "text-primary" : "text-muted-foreground"
                  )}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <item.icon className="h-6 w-6" aria-hidden="true" />
                  <span className="text-xs mt-1">{item.name}</span>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Main content */}
        <div className="flex flex-col flex-1 overflow-hidden w-full">
          <main className="flex-1 relative overflow-y-auto focus:outline-none">
            <div className="max-w-6xl mx-auto px-4 py-6 md:py-8 mt-12 md:mt-0 mb-16 md:mb-0">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
