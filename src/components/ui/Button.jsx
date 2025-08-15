import React from 'react'
import { cn } from '../../lib/utils'
import { Loader2 } from 'lucide-react'

const Button = React.forwardRef(({ 
  className, 
  variant = "primary", 
  size = "md", 
  children,
  isLoading = false,
  loadingText,
  leftIcon,
  rightIcon,
  ...props 
}, ref) => {
  const baseStyles = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
  
  const variants = {
    primary: "bg-primary text-white hover:bg-primary/90 dark:bg-primary-dark dark:hover:bg-primary-dark/90",
    secondary: "bg-muted text-muted-foreground hover:bg-muted/80 dark:bg-muted-dark dark:text-muted-foreground-dark dark:hover:bg-muted-dark/80",
    outline: "border border-border bg-surface hover:bg-muted dark:border-border-dark dark:bg-surface-dark dark:hover:bg-muted-dark",
    destructive: "bg-red-500 text-white hover:bg-red-500/90 dark:bg-red-600 dark:hover:bg-red-600/90"
  }
  
  const sizes = {
    sm: "h-9 px-3 text-sm",
    md: "h-10 px-4 py-2",
    lg: "h-11 px-8 text-lg"
  }

  return (
    <button
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        isLoading && "cursor-not-allowed",
        className
      )}
      ref={ref}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
          {loadingText || children}
          <span className="sr-only">Loading</span>
        </>
      ) : (
        <>
          {leftIcon && <span className="mr-2">{leftIcon}</span>}
          {children}
          {rightIcon && <span className="ml-2">{rightIcon}</span>}
        </>
      )}
    </button>
  )
})

Button.displayName = "Button"

export { Button }
