import { useEffect } from 'react'
import type { ToastMessage } from '../core/types'
import { TOAST_DURATION } from '../core/constants'

interface ToastProps {
  toast: ToastMessage | null
  onClose: () => void
}

export function Toast({ toast, onClose }: ToastProps) {
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        onClose()
      }, TOAST_DURATION)
      return () => clearTimeout(timer)
    }
  }, [toast, onClose])

  if (!toast) return null

  return (
    <div className={`toast toast-${toast.type || 'info'}`} role="alert">
      {toast.message}
    </div>
  )
}
