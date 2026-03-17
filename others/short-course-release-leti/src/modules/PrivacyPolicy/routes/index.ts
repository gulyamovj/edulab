import { mainLayoutRoutes } from '@/layouts/Root/layouts/Public/layouts/Main/routes'
import { createRoute } from '@tanstack/react-router'
import AccountDeletionPage from '../pages/AccountDeletion'
import PrivacyPolicyPage from '../pages/PrivacyPolicy'

const privacyPolicyParentRoute = createRoute({
  getParentRoute: () => mainLayoutRoutes,
  id: 'privacyPolicy',
})

const privacyPolicyRoute = createRoute({
  getParentRoute: () => privacyPolicyParentRoute,
  path: 'privacy-policy',
  component: PrivacyPolicyPage,
})

const accountDeletionRoute = createRoute({
  getParentRoute: () => privacyPolicyParentRoute,
  path: 'account-deletion',
  component: AccountDeletionPage,
})

export const privacyPolicyRoutes = privacyPolicyParentRoute.addChildren([privacyPolicyRoute, accountDeletionRoute])
