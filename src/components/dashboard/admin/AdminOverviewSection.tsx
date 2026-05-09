import type { AdminDashboardStats, AuthSuccessData } from '../../../types/auth'

type AdminOverviewSectionProps = {
  authState: AuthSuccessData
  dashboardError: string
  stats: AdminDashboardStats
}

function AdminOverviewSection ({ authState, dashboardError, stats }: AdminOverviewSectionProps) {
  return (
    <section className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--surface)] p-8 shadow-lg shadow-[var(--shadow-tint)]">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--brand-strong)]">Admin Control Center</p>
          <h2 className="mt-3 text-3xl font-semibold text-[var(--text-main)]">Platform overview and administration</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-[var(--text-soft)]">
            Manage users, create stores, review platform activity, and control account access from one dashboard.
          </p>
        </div>

        <div className="rounded-3xl bg-[var(--surface-muted)] px-5 py-4">
          <p className="text-sm text-[var(--text-soft)]">Signed in as</p>
          <p className="mt-2 text-lg font-semibold text-[var(--text-main)]">{authState.user.name}</p>
          <p className="mt-1 text-sm text-[var(--text-soft)]">{authState.user.email}</p>
        </div>
      </div>

      {dashboardError ? (
        <div className="mt-6 rounded-3xl bg-[var(--surface-muted)] p-5">
          <p className="text-sm text-[var(--danger)]">{dashboardError}</p>
        </div>
      ) : null}

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <article className="rounded-3xl bg-[var(--surface-muted)] p-5">
          <p className="text-sm text-[var(--text-soft)]">Total users</p>
          <p className="mt-3 text-3xl font-semibold text-[var(--text-main)]">{stats.totalUsers}</p>
        </article>

        <article className="rounded-3xl bg-[var(--surface-muted)] p-5">
          <p className="text-sm text-[var(--text-soft)]">Total stores</p>
          <p className="mt-3 text-3xl font-semibold text-[var(--text-main)]">{stats.totalStores}</p>
        </article>

        <article className="rounded-3xl bg-[var(--surface-muted)] p-5">
          <p className="text-sm text-[var(--text-soft)]">Submitted ratings</p>
          <p className="mt-3 text-3xl font-semibold text-[var(--text-main)]">{stats.totalRatings}</p>
        </article>
      </div>
    </section>
  )
}

export default AdminOverviewSection
