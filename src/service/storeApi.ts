import axios from 'axios'
import { API_BASE_URL } from '../constants/api'
import type { StorePayload, StoreRecord } from '../types/store'

const storeClient = axios.create({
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

function normalizeStoresResponse (payload: unknown): StoreRecord[] {
  if (Array.isArray(payload)) {
    return payload as StoreRecord[]
  }

  if (payload && typeof payload === 'object') {
    const data = payload as Record<string, unknown>

    if (Array.isArray(data.items)) {
      return data.items as StoreRecord[]
    }

    if (Array.isArray(data.stores)) {
      return data.stores as StoreRecord[]
    }

    if (Array.isArray(data.rows)) {
      return data.rows as StoreRecord[]
    }
  }

  return []
}

function normalizePaginatedStoresResponse (payload: unknown): { stores: StoreRecord[], total: number } {
  if (payload && typeof payload === 'object') {
    const data = payload as Record<string, unknown>
    const rows = Array.isArray(data.data)
      ? (data.data as StoreRecord[])
      : Array.isArray(data.stores)
        ? (data.stores as StoreRecord[])
        : Array.isArray(data.items)
          ? (data.items as StoreRecord[])
          : []

    const meta = data.meta && typeof data.meta === 'object' ? (data.meta as Record<string, unknown>) : null
    const total = typeof meta?.total === 'number' ? meta.total : rows.length

    return { stores: rows, total }
  }

  const stores = normalizeStoresResponse(payload)
  return { stores, total: stores.length }
}

function normalizeStoreResponse (payload: unknown): StoreRecord | null {
  if (payload && typeof payload === 'object') {
    const data = payload as Record<string, unknown>

    if (data.store && typeof data.store === 'object') {
      return data.store as StoreRecord
    }

    if (typeof data.id === 'number') {
      return data as unknown as StoreRecord
    }
  }

  return null
}

function normalizeOwnerDashboardStores (payload: unknown): StoreRecord[] {
  if (payload && typeof payload === 'object') {
    const data = payload as Record<string, unknown>

    if (Array.isArray(data.stores)) {
      return data.stores as StoreRecord[]
    }

    if (Array.isArray(data.items)) {
      return data.items as StoreRecord[]
    }

    if (Array.isArray(data.rows)) {
      return data.rows as StoreRecord[]
    }

    if (data.store && typeof data.store === 'object') {
      return [data.store as StoreRecord]
    }
  }

  return normalizeStoresResponse(payload)
}

export async function createStore (payload: StorePayload, token?: string) {
  try {
    const response = await storeClient.post('/stores', payload, {
      headers: authHeader(token),
    })
    return response.data
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error })
  }
}

export async function getOwnerStores (ownerId: number, token: string) {
  try {
    const response = await storeClient.get('/stores/owner/dashboard', {
      headers: authHeader(token),
      params: {
        ownerId,
      },
    })

    return normalizeOwnerDashboardStores(response.data?.data)
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error })
  }
}

export async function getStores (options?: { search?: string, userId?: number, page?: number, limit?: number }) {
  try {
    const response = await storeClient.get('/stores', {
      params: {
        ...(options?.search ? { search: options.search } : {}),
        ...(options?.userId ? { userId: options.userId } : {}),
        ...(options?.page ? { page: options.page } : {}),
        ...(options?.limit ? { limit: options.limit } : {}),
      },
    })

    return normalizePaginatedStoresResponse(response.data?.data)
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error })
  }
}

export async function getStoreById (storeId: number, userId?: number) {
  try {
    const response = await storeClient.get(`/stores/${storeId}`, {
      params: {
        ...(userId ? { userId } : {}),
      },
    })

    const store = normalizeStoreResponse(response.data?.data)

    if (!store) {
      throw new Error('Unable to load store details.')
    }

    return store
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error })
  }
}

export async function createRating (payload: { userId: number, storeId: number, rating: number }) {
  try {
    const response = await storeClient.post('/ratings', payload)
    return response.data
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error })
  }
}

export async function updateRatingForStore (storeId: number, payload: { userId: number, rating: number }) {
  try {
    const response = await storeClient.patch(`/ratings/${storeId}`, payload)
    return response.data
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error })
  }
}

export async function updateStore (storeId: number, payload: Partial<StorePayload>, token: string) {
  try {
    const response = await storeClient.patch(`/stores/${storeId}`, payload, {
      headers: authHeader(token),
    })

    return response.data
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error })
  }
}

export async function deleteStore (storeId: number, token: string) {
  try {
    const response = await storeClient.delete(`/stores/${storeId}`, {
      headers: authHeader(token),
    })

    return response.data
  } catch (error) {
    throw new Error(getErrorMessage(error), { cause: error })
  }
}
