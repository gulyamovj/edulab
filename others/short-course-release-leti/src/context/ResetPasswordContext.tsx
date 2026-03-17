import { createContext, PropsWithChildren, useContext } from 'react'

export const ResetPasswordContext = createContext<{ contact: string; type?: 'EMAIL' | 'PHONE' } | null>(null)

export default function ResetPasswordProvider({ children }: PropsWithChildren) {
  return (
    <ResetPasswordContext.Provider value={{ contact: '', type: undefined }}>{children}</ResetPasswordContext.Provider>
  )
}

export const useResetPasswordContext = () => {
  const context = useContext(ResetPasswordContext)
  if (!context) {
    throw new Error('useResetPasswordContext must be used within a ResetPasswordProvider')
  }
  return context
}
