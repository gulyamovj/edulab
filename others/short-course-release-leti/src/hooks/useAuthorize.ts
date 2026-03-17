/* eslint-disable */
import { definitions } from '@src/types/schema'
import { any } from 'ramda'
import { ROLES } from '@constants/roles'
import { useAuth } from '@src/context/AuthProvider'

type Roles = keyof typeof ROLES

export function useAuthorize() {
  const auth = useAuth()
  const roles = auth?.roles as unknown as Roles[]
  const rolesMap = auth?.roles_map as unknown as Record<Roles, Roles>

  /**
   * Returns true if at least one of user roles of the list match the predicate.
   *
   * Returns null if no roles found in userInfo
   *
   * @param predicate array of roles "['ADMIN', 'MODERATOR']", a string, RegExp or a predicate function
   *
   */
  function amI(
    predicate:
      | Roles
      | Roles[]
      | RegExp
      | ((roles: Roles[], roles_map: definitions['UserInfoDTO']['roles_map']) => boolean),
  ) {
    if (!roles || !roles.length) return false

    if (!rolesMap || !predicate) {
      return null //amI returns null if userInfo data is not present
    }
    if (Array.isArray(predicate)) {
      return any((role) => Object.prototype.hasOwnProperty.call(rolesMap, role), predicate)
    }
    if (typeof predicate === 'string') {
      return Object.prototype.hasOwnProperty.call(rolesMap, predicate)
    }
    if (predicate instanceof RegExp) {
      return any<Roles>((role) => predicate.test(role), roles)
    }
    if (typeof predicate === 'function') {
      return predicate(roles, rolesMap)
    }
  }

  return { amI, userInfoLoading: !roles, roles, rolesMap }
}
