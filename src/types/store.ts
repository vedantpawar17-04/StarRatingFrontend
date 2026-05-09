export type StorePayload = {
  name: string
  email: string
  address: string
  ownerId?: number
}

export type StoreRecord = {
  id: number
  name: string
  email: string
  address: string
  ownerId?: number | null
  owner?: {
    id: number
    name: string
    email: string
    role: 'STORE_OWNER'
  } | null
  averageRating?: number
  totalRatings?: number
  userSubmittedRating?: number | null
  canSubmitRating?: boolean
  canModifyRating?: boolean
  createdAt?: string
  updatedAt?: string
}
