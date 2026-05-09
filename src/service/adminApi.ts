import axios from 'axios'
import { API_BASE_URL } from '../constants/api'
import type { AdminDashboardStats, ManagedUserUpdatePayload, UserDetailRecord, UserRole } from '../types/auth'

const adminClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

type UserListItem = {
  id: number
  name: string
  email: string
  address: string
  role: UserRole
  createdAt: string
  updatedAt: string
}

function getErrorMessage (error: unknown) {
  if (axios.isAxiosError(error)) {
    return (
      error.response?.data?.message ??
      error.response?.data?.error ??
      error.message ??
      'Something went wrong while connecting to the backend.'
    )
  }

  return 'Something went wrong while connecting to the backend.'
}

function authHeader (token: string) {
  return {
    Authorization: `Bearer ${token}`,
  }
}

function normalizeUsersResponse (payload: unknown): { users: UserListItem[], total: number } {
  if (payload && typeof payload === 'object') {
    const data = payload as Record<string, unknown>
    const rows = Array.isArray(data.data)
      ? (data.data as UserListItem[])
      : Array.isArray(data.items)
        ? (data.items as UserListItem[])
        : []
    const meta = data.meta && typeof data.meta === 'object' ? (data.meta as Record<string, unknown>) : null
    const total = typeof meta?.total === 'number' ? meta.total : rows.length

    return { users: rows, total }
  }

  return { users: [], total: 0 }
}

function normalizeUserDetailResponse (payload: unknown): UserDetailRecord | null {
  if (payload && typeof payload === 'object') {
    const data = payload as Record<string, unknown>

    if (typeof data.id === 'number') {
      return data as UserDetailRecord
    }
  }

  return null
}

export async function getAdminDashboardStats (token: string) {
  try {
    const response = await adminClient.get<{ data: AdminDashboardStats }>('/admin/dashboard', {
      headers: authHeader(token),
    })

    return response.data.data
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error })
  }
}

export async function getAdminUsers (
  token: string,
  options?: { search?: string, role?: UserRole, page?: number, limit?: number },
) {
  try {
    const response = await adminClient.get('/users', {
      headers: authHeader(token),
      params: {
        ...(options?.search ? { search: options.search } : {}),
        ...(options?.role ? { role: options.role } : {}),
        ...(options?.page ? { page: options.page } : {}),
        ...(options?.limit ? { limit: options.limit } : {}),
      },
    })

    return normalizeUsersResponse(response.data?.data)
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error })
  }
}

export async function getAdminUserById (userId: number, token: string) {
  try {
    const response = await adminClient.get(`/users/${userId}`, {
      headers: authHeader(token),
    })
    const user = normalizeUserDetailResponse(response.data?.data)

    if (!user) {
      throw new Error('Unable to load user details.')
    }

    return user
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error })
  }
}

export async function updateAdminUser (userId: number, payload: ManagedUserUpdatePayload, token: string) {
  try {
    const response = await adminClient.patch(`/users/${userId}`, payload, {
      headers: authHeader(token),
    })

    return response.data?.data as UserDetailRecord
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error })
  }
}

export async function deleteAdminUser (userId: number, token: string) {
  try {
    return await adminClient.delete(`/users/${userId}`, {
      headers: authHeader(token),
    })
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error })
  }
}
