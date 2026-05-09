import axios from 'axios'
import { API_BASE_URL } from '../constants/api'
import type {
  AdminCreatePayload,
  ManagedUserPayload,
  ApiSuccessResponse,
  AuthSuccessData,
  LoginPayload,
  SignupPayload,
} from '../types/auth'

const authClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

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

function authHeader (token?: string) {
  return token
    ? {
        Authorization: `Bearer ${token}`,
      }
    : undefined
}

export async function loginUser (payload: LoginPayload) {
  try {
    const response = await authClient.post<ApiSuccessResponse<AuthSuccessData>>('/auth/login', payload)
    return response.data
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error })
  }
}

export async function registerUser (payload: SignupPayload) {
  try {
    const response = await authClient.post<ApiSuccessResponse<AuthSuccessData>>('/auth/register', payload)
    return response.data
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error })
  }
}

export async function createAdminUser (payload: AdminCreatePayload) {
  return createManagedUser(payload)
}

export async function createManagedUser (payload: ManagedUserPayload | AdminCreatePayload, token?: string) {
  try {
    const response = await authClient.post<ApiSuccessResponse<AuthSuccessData>>('/users', payload, {
      headers: authHeader(token),
    })
    return response.data
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error })
  }
}
