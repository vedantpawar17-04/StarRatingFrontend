import { Link } from 'react-router-dom'
import StoreForm, { storeToPayload } from '../../store/StoreForm'
import type { StorePayload, StoreRecord } from '../../../types/store'

type OwnerDashboardSectionProps = {
  stores: StoreRecord[]
  storeError: string
  isLoadingStores: boolean
  editingStoreId: number | null
  workingStoreId: number | null
  onStartEdit: (storeId: number) => void
  onCancelEdit: () => void
  onSubmitUpdate: (storeId: number, payload: StorePayload) => Promise<void>
  onDeleteStore: (storeId: number) => Promise<void>
}

function renderStars (rating: number) {
  const fullStars = Math.round(rating)

  return Array.from({ length: 5 }, (_, index) => (
    <span
      className={index < fullStars ? 'text-amber-400' : 'text-slate-300'}
      key={index}
    >
      ★
    </span>
  ))
}

function OwnerDashboardSection ({
  stores,
  storeError,
  isLoadingStores,
  editingStoreId,
  workingStoreId,
  onStartEdit,
  onCancelEdit,
  onSubmitUpdate,
  onDeleteStore,
}: OwnerDashboardSectionProps) {
  return (
    <div className="mt-8 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-[var(--text-main)]">Your Stores</h2>
          <p className="mt-2 text-sm text-[var(--text-soft)]">
            Create, update, and delete stores you own from this dashboard.
          </p>
        </div>

        <Link
          className="rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-medium text-white transition hover:bg-[var(--brand-strong)]"
          to="/stores/create"
        >
          Create Store
        </Link>
      </div>

      {storeError ? (
        <div className="rounded-3xl bg-[var(--surface-muted)] p-5">
          <p className="text-sm text-[var(--danger)]">{storeError}</p>
        </div>
      ) : null}

      {isLoadingStores ? (
        <div className="rounded-3xl bg-[var(--surface-muted)] p-5">
          <p className="text-sm text-[var(--text-soft)]">Loading your stores...</p>
        </div>
      ) : null}

      {!isLoadingStores && stores.length === 0 ? (
        <div className="rounded-3xl bg-[var(--surface-muted)] p-5">
          <p className="text-sm text-[var(--text-soft)]">
            No stores found yet. Use the create button to add your first store.
          </p>
        </div>
      ) : null}

      {!isLoadingStores
          ? stores.map((store) => (
              (() => {
                const averageRating = store.averageRating ?? 0
                const totalRatings = store.totalRatings ?? 0
                return (
            <article
              className="flex h-full flex-col rounded-[2rem] border border-[var(--border-soft)] bg-white p-6 shadow-[0_20px_45px_rgba(60,80,60,0.08)]"
              key={store.id}
            >
              {editingStoreId === store.id ? (
                <StoreForm
                  initialValues={storeToPayload(store)}
                  isSubmitting={workingStoreId === store.id}
                  onSubmit={(payload) => onSubmitUpdate(store.id, payload)}
                  submitLabel="Update Store"
                />
              ) : (
                <div className="flex flex-1 flex-col">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className="mt-3 text-2xl font-semibold text-[var(--text-main)]">{store.name}</h3>
                      </div>

                      <div className="rounded-full bg-[var(--surface-muted)] px-4 py-2 text-sm font-semibold text-[var(--text-main)]">
                        Avg: {averageRating.toFixed(1)}
                      </div>
                    </div>

                    <div className="mt-4 flex items-center gap-1 text-lg">
                      {renderStars(averageRating)}
                    </div>

                    <p className="mt-2 text-sm text-[var(--text-soft)]">
                      {totalRatings} {totalRatings === 1 ? 'rating' : 'ratings'}
                    </p>
                    <p className="mt-4 text-sm text-[var(--text-soft)]">{store.email}</p>
                    <p className="mt-1 text-sm text-[var(--text-soft)]">{store.address}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--border-soft)] pt-5">
                    <button
                      className="rounded-full border border-[var(--border-soft)] px-5 py-2 text-sm font-medium text-[var(--text-main)] transition hover:bg-[var(--surface)]"
                      onClick={() => onStartEdit(store.id)}
                      type="button"
                    >
                      Update
                    </button>
                    <button
                      className="rounded-full bg-[var(--danger)] px-5 py-2 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
                      disabled={workingStoreId === store.id}
                      onClick={() => void onDeleteStore(store.id)}
                      type="button"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}

              {editingStoreId === store.id ? (
                <div className="mt-4">
                  <button
                    className="rounded-full border border-[var(--border-soft)] px-5 py-2 text-sm font-medium text-[var(--text-main)] transition hover:bg-[var(--surface)]"
                    onClick={onCancelEdit}
                    type="button"
                  >
                    Cancel
                  </button>
                </div>
              ) : null}
            </article>
                )
              })()
          ))
        : null}
    </div>
  )
}

export default OwnerDashboardSection
