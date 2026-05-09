import type { AuthSuccessData, UserRole } from '../../../types/auth'

type RoleDashboardIntroProps = {
  authState: AuthSuccessData | null
  role: UserRole
  matchesRole: boolean
}

const titleByRole: Record<UserRole, string> = {
  ADMIN: 'Admin Dashboard',
  STORE_OWNER: 'Store Owner Dashboard',
  USER: 'User Dashboard',
}

const descriptionByRole: Record<UserRole, string> = {
  ADMIN: 'Manage platform users, stores, and overall system activity from one place.',
  STORE_OWNER: 'Track your stores, ratings, and store performance insights.',
  USER: 'Browse stores, manage ratings, and keep your activity organized.',
}

function RoleDashboardIntro ({ authState, role, matchesRole }: RoleDashboardIntroProps) {
  return (
    <>
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--brand-strong)]">
        {role}
      </p>
      <h1 className="mt-4 text-4xl font-semibold text-[var(--text-main)]">{titleByRole[role]}</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--text-soft)]">
        {descriptionByRole[role]}
      </p>

      {matchesRole && authState ? (
        <div className="mt-8 grid gap-4 md:grid-cols-1">
          <div className="rounded-3xl bg-[var(--surface-muted)] p-5">
            <p className="text-sm text-[var(--text-soft)]">Signed in as</p>
            <p className="mt-2 text-xl font-semibold text-[var(--text-main)]">{authState.user.name}</p>
            <p className="mt-1 text-sm text-[var(--text-soft)]">{authState.user.address}</p>
          </div>
        </div>
      ) : (
        <div className="mt-8 rounded-3xl bg-[var(--surface-muted)] p-5">
          <p className="text-sm text-[var(--text-soft)]">
            This dashboard route is ready, but there is no active authenticated user for this role yet.
          </p>
        </div>
      )}
    </>
  )
}

export default RoleDashboardIntro
