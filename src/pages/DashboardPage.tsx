import { useEffect, useState } from 'react'
import AdminDashboardSection from '../components/dashboard/admin/AdminDashboardSection'
import OwnerDashboardSection from '../components/dashboard/owner/OwnerDashboardSection'
import RoleDashboardIntro from '../components/dashboard/shared/RoleDashboardIntro'
import UserDashboardSection from '../components/dashboard/user/UserDashboardSection'
import { deleteStore, getOwnerStores, getStores, updateStore } from '../service/storeApi'
import type { AuthSuccessData, UserRole } from '../types/auth'
import type { StorePayload, StoreRecord } from '../types/store'

type DashboardPageProps = {
  authState: AuthSuccessData | null
  role: UserRole
  searchQuery: string
}

function DashboardPage ({ authState, role, searchQuery }: DashboardPageProps) {
  const [stores, setStores] = useState<StoreRecord[]>([])
  const [isLoadingStores, setIsLoadingStores] = useState(false)
  const [storeError, setStoreError] = useState('')
  const [editingStoreId, setEditingStoreId] = useState<number | null>(null)
  const [workingStoreId, setWorkingStoreId] = useState<number | null>(null)

  const matchesRole = authState?.user.role === role
  const isAdminDashboard = role === 'ADMIN' && matchesRole && !!authState
  const isOwnerDashboard = role === 'STORE_OWNER' && matchesRole && !!authState
  const isUserDashboard = role === 'USER' && matchesRole && !!authState

  useEffect(() => {
    if (!isOwnerDashboard || !authState) {
      return
    }

    const ownerId = authState.user.id
    const accessToken = authState.accessToken

    async function loadStores () {
      setIsLoadingStores(true)
      setStoreError('')

      try {
        const ownerStores = await getOwnerStores(ownerId, accessToken)
        setStores(ownerStores)
      } catch (error) {
        setStoreError(error instanceof Error ? error.message : 'Unable to load stores.')
      } finally {
        setIsLoadingStores(false)
      }
    }

    void loadStores()
  }, [authState, isOwnerDashboard])

  useEffect(() => {
    if (!isUserDashboard || !authState) {
      setStores([])
      setStoreError('')
      setIsLoadingStores(false)
      return
    }

    const userId = authState.user.id

    async function loadStores () {
      setIsLoadingStores(true)
      setStoreError('')

      try {
        const response = await getStores({ userId })
        setStores(response.stores)
      } catch (error) {
        setStoreError(error instanceof Error ? error.message : 'Unable to load stores.')
      } finally {
        setIsLoadingStores(false)
      }
    }

    void loadStores()
  }, [authState, isUserDashboard])

  async function handleUpdateStore (storeId: number, payload: StorePayload) {
    if (!authState) {
      throw new Error('You need to be signed in to update a store.')
    }

    setWorkingStoreId(storeId)

    try {
      await updateStore(
        storeId,
        {
          name: payload.name,
          email: payload.email,
          address: payload.address,
        },
        authState.accessToken,
      )

      setStores((current) =>
        current.map((store) =>
          store.id === storeId
            ? { ...store, name: payload.name, email: payload.email, address: payload.address }
            : store,
        ),
      )
      setEditingStoreId(null)
    } finally {
      setWorkingStoreId(null)
    }
  }

  async function handleDeleteStore (storeId: number) {
    if (!authState) {
      return
    }

    setWorkingStoreId(storeId)
    setStoreError('')

    try {
      await deleteStore(storeId, authState.accessToken)
      setStores((current) => current.filter((store) => store.id !== storeId))
    } catch (error) {
      setStoreError(error instanceof Error ? error.message : 'Unable to delete store.')
    } finally {
      setWorkingStoreId(null)
    }
  }

  const sortedStores = [...stores].sort((left, right) => {
    const averageDifference = (right.averageRating ?? 0) - (left.averageRating ?? 0)

    if (averageDifference !== 0) {
      return averageDifference
    }

    const totalRatingsDifference = (right.totalRatings ?? 0) - (left.totalRatings ?? 0)

    if (totalRatingsDifference !== 0) {
      return totalRatingsDifference
    }

    return left.name.localeCompare(right.name)
  })

  const normalizedSearchQuery = searchQuery.trim().toLowerCase()
  const filteredStores = normalizedSearchQuery.length === 0
    ? sortedStores
    : sortedStores.filter((store) => {
        const searchableText = [store.name, store.address, store.email]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()

        return searchableText.includes(normalizedSearchQuery)
      })

  return (
  <section className="mx-auto w-full max-w-7xl px-6 py-16">
        {isAdminDashboard ? (
          <AdminDashboardSection authState={authState} searchQuery={searchQuery} />
        ) : isUserDashboard ? (
          <UserDashboardSection
            authState={authState}
            isLoadingStores={isLoadingStores}
            searchQuery={searchQuery}
            storeError={storeError}
            stores={filteredStores}
          />
        ) : (
          <RoleDashboardIntro
            authState={authState}
            matchesRole={matchesRole}
            role={role}
          />
        )}

        {isOwnerDashboard ? (
          <OwnerDashboardSection
            editingStoreId={editingStoreId}
            isLoadingStores={isLoadingStores}
            onCancelEdit={() => setEditingStoreId(null)}
            onDeleteStore={handleDeleteStore}
            onStartEdit={setEditingStoreId}
            onSubmitUpdate={handleUpdateStore}
            storeError={storeError}
            stores={stores}
            workingStoreId={workingStoreId}
          />
        ) : null}
    </section>
  )
}

export default DashboardPage
