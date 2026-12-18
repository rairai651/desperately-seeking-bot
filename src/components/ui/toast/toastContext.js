import { createContext, useContext } from 'react'

export const ToastContext = createContext(() => {})

/** `const toast = useToast(); toast({ title, description, tone })` */
export function useToast() {
  return useContext(ToastContext)
}
