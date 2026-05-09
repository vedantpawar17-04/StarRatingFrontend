import type { AuthSuccessData } from '../../../types/auth'
import type { StoreRecord } from '../../../types/store'
import StoreCard from '../../store/StoreCard'

type UserDashboardSectionProps = {
  authState: AuthSuccessData | null
  isLoadingStores: boolean
  searchQuery: string
  storeError: string
  stores: StoreRecord[]
}


function UserDashboardSection ({
  authState,
  isLoadingStores,
  searchQuery,
  storeError,
  stores,
}: UserDashboardSectionProps) {
  if (!authState || authState.user.role !== 'USER') {
    return (
      <div className="rounded-3xl bg-[var(--surface-muted)] p-5">
        <p className="text-sm text-[var(--text-soft)]">
          Sign in with a user account to view your dashboard details.
        </p>
      </div>
    )
  }

  const hasSearchQuery = searchQuery.trim().length > 0


  return (

    <>
      <section id="user-store-browser">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--brand-strong)]">
            Discover Stores
          </p>
        </div>

        <div className="mt-8 space-y-6">
          {storeError ? (
            <div className="rounded-3xl bg-[var(--surface-muted)] p-5">
              <p className="text-sm text-[var(--danger)]">{storeError}</p>
            </div>
          ) : null}

          {isLoadingStores ? (
            <div className="rounded-3xl bg-[var(--surface-muted)] p-5">
              <p className="text-sm text-[var(--text-soft)]">Loading stores...</p>
            </div>
          ) : null}

          {!isLoadingStores && stores.length === 0 ? (
            <div className="rounded-3xl bg-[var(--surface-muted)] p-5">
              <p className="text-sm text-[var(--text-soft)]">
                {hasSearchQuery
                  ? `No stores match "${searchQuery.trim()}".`
                  : 'No stores are available yet. Add some stores from the store owner flow and they will appear here.'}
              </p>
            </div>
          ) : null}

          {!isLoadingStores && stores.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {stores.map((store) => (
                <StoreCard key={store.id} store={store} />
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </>
  )
}

export default UserDashboardSection
