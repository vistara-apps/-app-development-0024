import React, { useState } from 'react'
import { cn } from '../../lib/utils'
import { AlertCircle, Eye, EyeOff } from 'lucide-react'

const Input = React.forwardRef(({ 
  className, 
  type = "text", 
  error,
  isInvalid,
  ...props 
}, ref) => {
  const [showPassword, setShowPassword] = useState(false)
  const isPasswordInput = type === 'password'
  const inputType = isPasswordInput && showPassword ? 'text' : type

  return (
    <div className="relative w-full">
      <input
        type={inputType}
        className={cn(
          "flex h-10 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-gray-900 dark:text-gray-100 placeholder:text-muted-foreground dark:placeholder:text-muted-foreground-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-surface-dark dark:border-border-dark",
          isInvalid && "border-red-500 focus-visible:ring-red-500",
          isPasswordInput && "pr-10",
          className
        )}
        ref={ref}
        aria-invalid={isInvalid || undefined}
        {...props}
      />
      
      {isPasswordInput && (
        <button
          type="button"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-gray-900 dark:hover:text-gray-100"
          onClick={() => setShowPassword(!showPassword)}
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      )}
      
      {isInvalid && (
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500">
          <AlertCircle className="h-4 w-4" />
        </div>
      )}
      
      {error && (
        <p className="mt-1 text-xs text-red-500">{error}</p>
      )}
    </div>
  )
})

const Textarea = React.forwardRef(({ 
  className, 
  error,
  isInvalid,
  ...props 
}, ref) => {
  return (
    <div className="w-full">
      <textarea
        className={cn(
          "flex min-h-[80px] w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-gray-900 dark:text-gray-100 placeholder:text-muted-foreground dark:placeholder:text-muted-foreground-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-surface-dark dark:border-border-dark",
          isInvalid && "border-red-500 focus-visible:ring-red-500",
          className
        )}
        ref={ref}
        aria-invalid={isInvalid || undefined}
        {...props}
      />
      
      {error && (
        <p className="mt-1 text-xs text-red-500">{error}</p>
      )}
    </div>
  )
})

const Label = React.forwardRef(({ className, required, children, ...props }, ref) => (
  <label
    ref={ref}
    className={cn(
      "text-sm font-medium leading-none text-gray-900 dark:text-gray-100 peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-2 block",
      className
    )}
    {...props}
  >
    {children}
    {required && <span className="text-red-500 ml-1">*</span>}
  </label>
))

const FormGroup = React.forwardRef(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("space-y-2 mb-4", className)}
    {...props}
  >
    {children}
  </div>
))

Input.displayName = "Input"
Textarea.displayName = "Textarea"
Label.displayName = "Label"
FormGroup.displayName = "FormGroup"

export { Input, Textarea, Label, FormGroup }
