// CHANGED: Created new PublicLayout component for public-facing routes
// This layout wraps public routes that don't require authentication
import { Outlet } from '@tanstack/react-router'

export const PublicLayout = () => {
  return (
    <>
      {/* CHANGED: Public layout wrapper - contains Main layout and other public routes */}
      <Outlet />
    </>
  )
}
