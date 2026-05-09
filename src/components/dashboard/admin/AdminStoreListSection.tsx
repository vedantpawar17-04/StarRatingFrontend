import type { StoreRecord } from '../../../types/store'

type AdminStoreListSectionProps = {
  filteredStores: StoreRecord[]
  isLoadingDashboard: boolean
  stores: StoreRecord[]
}

function AdminStoreListSection ({
  filteredStores,
  isLoadingDashboard,
  stores,
}: AdminStoreListSectionProps) {
  return (
    <section className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--surface)] p-8 shadow-lg shadow-[var(--shadow-tint)]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--brand-strong)]">Store Listing</p>
          <h3 className="mt-3 text-2xl font-semibold text-[var(--text-main)]">All stores</h3>
          <p className="mt-2 text-sm text-[var(--text-soft)]">
            Filtered by the shared search bar across name, email, address, and rating.
          </p>
        </div>

        <div className="rounded-full bg-[var(--surface-muted)] px-4 py-2 text-sm text-[var(--text-soft)]">
          Showing {filteredStores.length} of {stores.length}
        </div>
      </div>

      {isLoadingDashboard ? (
        <div className="mt-6 rounded-3xl bg-[var(--surface-muted)] p-5">
          <p className="text-sm text-[var(--text-soft)]">Loading stores and users...</p>
        </div>
      ) : null}

      {!isLoadingDashboard && filteredStores.length === 0 ? (
        <div className="mt-6 rounded-3xl bg-[var(--surface-muted)] p-5">
          <p className="text-sm text-[var(--text-soft)]">
            No stores match the current search filters.
          </p>
        </div>
      ) : null}

      {!isLoadingDashboard && filteredStores.length > 0 ? (
        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-y-3">
            <thead>
              <tr className="text-left text-xs uppercase tracking-[0.18em] text-[var(--text-soft)]">
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Email</th>
                <th className="px-4 py-2">Address</th>
                <th className="px-4 py-2">Rating</th>
              </tr>
            </thead>
            <tbody>
              {filteredStores.map((store) => (
                <tr className="rounded-3xl bg-[var(--surface-muted)] text-sm text-[var(--text-main)]" key={store.id}>
                  <td className="rounded-l-3xl px-4 py-4 font-medium">{store.name}</td>
                  <td className="px-4 py-4">{store.email}</td>
                  <td className="px-4 py-4">{store.address}</td>
                  <td className="rounded-r-3xl px-4 py-4">
                    {(store.averageRating ?? 0).toFixed(1)} / 5
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  )
}

export default AdminStoreListSection
