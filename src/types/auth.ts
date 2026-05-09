export type AuthMode = 'login' | 'signup'
export type UserRole = 'ADMIN' | 'USER' | 'STORE_OWNER'

export type LoginPayload = {
  email: string
  password: string
  role: UserRole
}

export type SignupPayload = {
  name: string
  email: string
  address: string
  password: string
  role: Exclude<UserRole, 'ADMIN'>
}

export type AdminCreatePayload = {
  name: string
  email: string
  address: string
  password: string
  role: 'ADMIN'
}

export type ManagedUserPayload = {
  name: string
  email: string
  address: string
  password: string
  role: 'STORE_OWNER' | 'USER'
}

export type ManagedUserUpdatePayload = {
  name: string
  email: string
  address: string
  role: UserRole
}

export type AuthUser = {
  id: number
  name: string
  email: string
  address: string
  role: UserRole
  createdAt: string
  updatedAt: string
}

export type UserDetailRecord = AuthUser & {
  storeOwnerRating?: number | null
}

export type AuthSuccessData = {
  accessToken: string
  user: AuthUser
}

export type ApiSuccessResponse<T> = {
  success: true
  data: T
}

export type AdminDashboardStats = {
  totalUsers: number
  totalStores: number
  totalRatings: number
}

export function getDashboardPath (role: UserRole) {
  switch (role) {
    case 'ADMIN':
      return '/dashboard/admin'
    case 'STORE_OWNER':
      return '/dashboard/store-owner'
    case 'USER':
    default:
      return '/dashboard/user'
  }
}

export function getPostAuthPath (role: UserRole) {
  return getDashboardPath(role)
}
