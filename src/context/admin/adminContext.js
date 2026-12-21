import { createContext, useContext } from 'react'

/**
 * Everything admin pages share: data, mutations, search and case opening.
 * Provided by the admin layout (`pages/AdminDashboard.jsx`).
 */
export const AdminContext = createContext(null)

export function useAdmin() {
  const value = useContext(AdminContext)
  if (!value) throw new Error('useAdmin must be used inside the admin layout')
  return value
}
