import type { ManagedUserUpdatePayload, UserDetailRecord, UserRole } from '../../../types/auth'

export const USER_ROLES: UserRole[] = ['ADMIN', 'STORE_OWNER', 'USER']

export function formatRoleLabel (role: UserRole) {
  return role
    .toLowerCase()
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

export function matchSearch (values: Array<string | number | null | undefined>, query: string) {
  if (!query) {
    return true
  }

  return values
    .filter((value) => value !== null && value !== undefined)
    .join(' ')
    .toLowerCase()
    .includes(query)
}

export function toEditForm (user: UserDetailRecord): ManagedUserUpdatePayload {
  return {
    name: user.name,
    email: user.email,
    address: user.address,
    role: user.role,
  }
}
