import { Navigate } from '@tanstack/react-router'
import { useAuth } from '@src/context/AuthProvider'
import { ROLES } from '@/constants/roles'

export function IndexPage() {
  const auth = useAuth()

  // Redirect registered users to their role-specific pages
  if (auth?.roles_map) {
    if (ROLES.ADMIN in auth.roles_map || ROLES.SUPER_ADMIN in auth.roles_map) {
      return <Navigate to='/admin/panel/analytics' replace />
    }
    if (ROLES.TEACHER in auth.roles_map) {
      return <Navigate to='/teacher/dashboard' replace />
    }
    if (ROLES.STUDENT in auth.roles_map) {
      // CHANGED: Added required search parameter for learner/main route
      return <Navigate to='/learner/main' search={{ search: '' }} replace />
    }
  }

  // Redirect unauthenticated users to main page
  return <Navigate to='/main' replace />
}
