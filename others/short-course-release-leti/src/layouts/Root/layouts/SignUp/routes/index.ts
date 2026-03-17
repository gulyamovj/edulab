// CHANGED: Updated to clarify SignUpLayout structure
// This layout handles authentication-related routes (login, sign-up, password reset)
// SignUpLayout is a direct child of rootRoutes for authentication flows
import { rootRoutes } from '@/layouts/Root/routes'
import { createRoute } from '@tanstack/react-router'
import { SignUpLayout } from '../pages/SignUpLayout'
import { resetPasswordRoutesWithSteps, signInRoutes, signUpRoutes } from '@src/modules/SignUp/routes'

// CHANGED: SignUpLayout - parent for all authentication routes (login, sign-up, password reset)
// Includes authorization steps and Login functionality
export const signUpLayoutRoutes = createRoute({
  getParentRoute: () => rootRoutes,
  id: 'signUpLayout',
  component: SignUpLayout,
  shouldReload: false,
})

// CHANGED: Combine SignUpLayout with authentication module routes
// Includes: Login (signInRoutes), SignUp steps (signUpRoutes), Password reset (resetPasswordRoutesWithSteps)
export const pathlessSignUpLayoutRoutes = signUpLayoutRoutes.addChildren([
  signInRoutes, // Login routes
  signUpRoutes, // Sign-up authorization steps
  resetPasswordRoutesWithSteps, // Password reset flows
])
