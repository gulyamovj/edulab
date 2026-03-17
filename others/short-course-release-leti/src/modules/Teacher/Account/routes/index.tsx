import { teacherLayoutRoute } from '@/layouts/Root/layouts/Authorized/layouts/Teacher/routes'
import { TeacherAccount } from '../pages/TeacherAccount'
import { createRoute } from '@tanstack/react-router'

export const teacherAccountRoute = createRoute({
  preload: false,
  getParentRoute: () => teacherLayoutRoute,
  path: 'teacher/account',
  component: TeacherAccount,
})
