import React from 'react'
import { cn } from '../../lib/utils'

const Card = React.forwardRef(({ className, variant = "default", ...props }, ref) => {
  const variants = {
    default: "bg-surface border border-border shadow-card dark:bg-surface-dark dark:border-border-dark dark:shadow-card-dark",
    elevated: "bg-surface border border-border shadow-lg dark:bg-surface-dark dark:border-border-dark dark:shadow-xl"
  }

  return (
    <div
      ref={ref}
      className={cn(
        "rounded-lg p-4 md:p-6 transition-all",
        variants[variant],
        className
      )}
      {...props}
    />
  )
})

const CardHeader = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 pb-4", className)}
    {...props}
  />
))

const CardTitle = React.forwardRef(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("text-heading font-medium leading-none tracking-tight text-gray-900 dark:text-gray-100", className)}
    {...props}
  />
))

const CardDescription = React.forwardRef(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-muted-foreground dark:text-muted-foreground-dark", className)}
    {...props}
  />
))

const CardContent = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("pt-0", className)} {...props} />
))

const CardFooter = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center pt-4 mt-auto", className)}
    {...props}
  />
))

Card.displayName = "Card"
CardHeader.displayName = "CardHeader"
CardTitle.displayName = "CardTitle"
CardDescription.displayName = "CardDescription"
CardContent.displayName = "CardContent"
CardFooter.displayName = "CardFooter"

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter }
