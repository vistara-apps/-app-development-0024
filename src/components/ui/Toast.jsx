import React, { useState, useEffect, createContext, useContext } from 'react'
import { cn } from '../../lib/utils'
import { X, CheckCircle, AlertTriangle, Info } from 'lucide-react'

const ToastContext = createContext({
  showToast: () => {},
  hideToast: () => {},
})

export function useToast() {
  return useContext(ToastContext)
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const showToast = ({ title, description, type = 'default', duration = 5000 }) => {
    const id = Date.now().toString()
    setToasts((prev) => [...prev, { id, title, description, type, duration }])
    return id
  }

  const hideToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }

  return (
    <ToastContext.Provider value={{ showToast, hideToast }}>
      {children}
      <ToastContainer toasts={toasts} hideToast={hideToast} />
    </ToastContext.Provider>
  )
}

function ToastContainer({ toasts, hideToast }) {
  return (
    <div className="fixed bottom-0 right-0 z-50 flex flex-col gap-2 p-4 max-h-screen overflow-hidden pointer-events-none">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onClose={() => hideToast(toast.id)} />
      ))}
    </div>
  )
}

function Toast({ toast, onClose }) {
  const { id, title, description, type, duration } = toast

  useEffect(() => {
    if (duration) {
      const timer = setTimeout(() => {
        onClose()
      }, duration)
      return () => clearTimeout(timer)
    }
  }, [duration, onClose])

  const icons = {
    success: <CheckCircle className="h-5 w-5 text-green-500" />,
    error: <AlertTriangle className="h-5 w-5 text-red-500" />,
    warning: <AlertTriangle className="h-5 w-5 text-amber-500" />,
    info: <Info className="h-5 w-5 text-blue-500" />,
    default: null,
  }

  const backgrounds = {
    success: 'bg-green-50 border-green-200',
    error: 'bg-red-50 border-red-200',
    warning: 'bg-amber-50 border-amber-200',
    info: 'bg-blue-50 border-blue-200',
    default: 'bg-surface border-border',
  }

  return (
    <div
      className={cn(
        'pointer-events-auto w-full max-w-sm overflow-hidden rounded-lg border shadow-lg animate-slide-up',
        backgrounds[type] || backgrounds.default
      )}
      role="alert"
    >
      <div className="p-4">
        <div className="flex items-start">
          {icons[type] && <div className="flex-shrink-0 mr-3">{icons[type]}</div>}
          <div className="flex-1">
            {title && <h3 className="text-sm font-medium text-gray-900">{title}</h3>}
            {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
          </div>
          <button
            type="button"
            className="ml-4 inline-flex flex-shrink-0 rounded-md text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary"
            onClick={onClose}
          >
            <span className="sr-only">Close</span>
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

export function Toast({ children, type = 'default', className, ...props }) {
  return (
    <div
      className={cn(
        'pointer-events-auto w-full max-w-sm overflow-hidden rounded-lg border shadow-lg',
        {
          'bg-green-50 border-green-200': type === 'success',
          'bg-red-50 border-red-200': type === 'error',
          'bg-amber-50 border-amber-200': type === 'warning',
          'bg-blue-50 border-blue-200': type === 'info',
          'bg-surface border-border': type === 'default',
        },
        className
      )}
      role="alert"
      {...props}
    >
      <div className="p-4">{children}</div>
    </div>
  )
}

