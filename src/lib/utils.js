import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

export function formatDate(date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date))
}

export function calculateUptime(logs) {
  if (!logs || logs.length === 0) return 0
  
  const totalHours = logs.reduce((sum, log) => {
    if (log.metricType === 'uptime') {
      return sum + parseFloat(log.value || 0)
    }
    return sum
  }, 0)
  
  const totalPossibleHours = logs.length * 24
  return Math.round((totalHours / totalPossibleHours) * 100)
}

export function calculateROI(initialInvestment, monthlySavings, months) {
  const totalSavings = monthlySavings * months
  const roi = ((totalSavings - initialInvestment) / initialInvestment) * 100
  return Math.round(roi * 100) / 100
}