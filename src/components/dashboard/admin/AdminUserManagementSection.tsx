import type { ManagedUserUpdatePayload, UserDetailRecord, UserRole } from '../../../types/auth'
import { formatRoleLabel, USER_ROLES } from './adminDashboardUtils'

type AdminUserManagementSectionProps = {
  editUserError: string
  editingUserId: number | null
  editUserForm: ManagedUserUpdatePayload | null
  editUserSuccess: string
  filteredUsers: UserDetailRecord[]
  handleCancelEditUser: () => void
  handleDeleteUser: (user: UserDetailRecord) => Promise<void>
  handleStartEditUser: (user: UserDetailRecord) => void
  handleSubmitEditUser: (event: React.FormEvent<HTMLFormElement>) => Promise<void>
  isLoadingDashboard: boolean
  setEditUserForm: React.Dispatch<React.SetStateAction<ManagedUserUpdatePayload | null>>
  setUserRoleFilter: React.Dispatch<React.SetStateAction<"ALL" | UserRole>>
  userRoleFilter: 'ALL' | UserRole
  workingUserId: number | null
}

function AdminUserManagementSection ({
  editUserError,
  editingUserId,
  editUserForm,
  editUserSuccess,
  filteredUsers,
  handleCancelEditUser,
  handleDeleteUser,
  handleStartEditUser,
  handleSubmitEditUser,
  isLoadingDashboard,
  setEditUserForm,
  setUserRoleFilter,
  userRoleFilter,
  workingUserId,
}: AdminUserManagementSectionProps) {
  return (
    <section className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--surface)] p-8 shadow-lg shadow-[var(--shadow-tint)]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--brand-strong)]">User Listing</p>
          <h3 className="mt-3 text-2xl font-semibold text-[var(--text-main)]">Admin authority on platform users</h3>
          <p className="mt-2 text-sm text-[var(--text-soft)]">
            Search by name, email, address, or role, then edit or delete users directly from the listing.
          </p>
        </div>

        <label className="space-y-2">
          <span className="block text-sm font-medium text-[var(--text-main)]">Role filter</span>
          <select
            className="rounded-full border border-[var(--border-soft)] bg-[var(--surface-muted)] px-4 py-2 text-sm outline-none transition focus:border-[var(--brand)]"
            onChange={(event) => setUserRoleFilter(event.target.value as 'ALL' | UserRole)}
            value={userRoleFilter}
          >
            <option value="ALL">All roles</option>
            {USER_ROLES.map((role) => (
              <option key={role} value={role}>
                {formatRoleLabel(role)}
              </option>
            ))}
          </select>
        </label>
      </div>

      {editUserError ? (
        <div className="mt-6 rounded-3xl bg-[var(--surface-muted)] p-5">
          <p className="text-sm text-[var(--danger)]">{editUserError}</p>
        </div>
      ) : null}

      {editUserSuccess ? (
        <div className="mt-6 rounded-3xl bg-[var(--surface-muted)] p-5">
          <p className="text-sm text-[var(--brand-strong)]">{editUserSuccess}</p>
        </div>
      ) : null}

      {editingUserId !== null && editUserForm ? (
        <form className="mt-6 rounded-3xl bg-[var(--surface-muted)] p-6" onSubmit={(event) => void handleSubmitEditUser(event)}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h4 className="text-lg font-semibold text-[var(--text-main)]">Edit user</h4>
              <p className="mt-1 text-sm text-[var(--text-soft)]">
                Update account details and role from the admin dashboard.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                className="rounded-full border border-[var(--border-soft)] px-4 py-2 text-sm font-medium text-[var(--text-main)] transition hover:bg-white"
                onClick={handleCancelEditUser}
                type="button"
              >
                Cancel
              </button>
              <button
                className="rounded-full bg-[var(--brand)] px-4 py-2 text-sm font-medium text-white transition hover:bg-[var(--brand-strong)] disabled:cursor-not-allowed disabled:opacity-70"
                disabled={workingUserId === editingUserId}
                type="submit"
              >
                {workingUserId === editingUserId ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <label className="block space-y-2">
              <span className="text-sm font-medium text-[var(--text-main)]">Name</span>
              <input
                className="w-full rounded-2xl border border-[var(--border-soft)] bg-white px-4 py-3 outline-none transition focus:border-[var(--brand)]"
                onChange={(event) =>
                  setEditUserForm((current) => current ? { ...current, name: event.target.value } : current)}
                required
                type="text"
                value={editUserForm.name}
              />
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-medium text-[var(--text-main)]">Email</span>
              <input
                className="w-full rounded-2xl border border-[var(--border-soft)] bg-white px-4 py-3 outline-none transition focus:border-[var(--brand)]"
                onChange={(event) =>
                  setEditUserForm((current) => current ? { ...current, email: event.target.value } : current)}
                required
                type="email"
                value={editUserForm.email}
              />
            </label>

            <label className="block space-y-2 md:col-span-2">
              <span className="text-sm font-medium text-[var(--text-main)]">Address</span>
              <input
                className="w-full rounded-2xl border border-[var(--border-soft)] bg-white px-4 py-3 outline-none transition focus:border-[var(--brand)]"
                onChange={(event) =>
                  setEditUserForm((current) => current ? { ...current, address: event.target.value } : current)}
                required
                type="text"
                value={editUserForm.address}
              />
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-medium text-[var(--text-main)]">Role</span>
              <select
                className="w-full rounded-2xl border border-[var(--border-soft)] bg-white px-4 py-3 outline-none transition focus:border-[var(--brand)]"
                onChange={(event) =>
                  setEditUserForm((current) => current ? { ...current, role: event.target.value as UserRole } : current)}
                value={editUserForm.role}
              >
                {USER_ROLES.map((role) => (
                  <option key={role} value={role}>
                    {formatRoleLabel(role)}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </form>
      ) : null}

      {!isLoadingDashboard && filteredUsers.length === 0 ? (
        <div className="mt-6 rounded-3xl bg-[var(--surface-muted)] p-5">
          <p className="text-sm text-[var(--text-soft)]">
            No users match the current filters.
          </p>
        </div>
      ) : null}

      {!isLoadingDashboard && filteredUsers.length > 0 ? (
        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-y-3">
            <thead>
              <tr className="text-left text-xs uppercase tracking-[0.18em] text-[var(--text-soft)]">
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Email</th>
                <th className="px-4 py-2">Address</th>
                <th className="px-4 py-2">Role</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr className="bg-[var(--surface-muted)] text-sm text-[var(--text-main)]" key={user.id}>
                  <td className="rounded-l-3xl px-4 py-4 font-medium">{user.name}</td>
                  <td className="px-4 py-4">{user.email}</td>
                  <td className="px-4 py-4">{user.address}</td>
                  <td className="px-4 py-4">{formatRoleLabel(user.role)}</td>
                  <td className="rounded-r-3xl px-4 py-4">
                    <div className="flex flex-wrap gap-3">
                      <button
                        className="rounded-full border border-[var(--border-soft)] px-4 py-2 text-sm font-medium transition hover:bg-white"
                        onClick={() => handleStartEditUser(user)}
                        type="button"
                      >
                        Edit
                      </button>
                      <button
                        className="rounded-full bg-[var(--danger)] px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
                        disabled={workingUserId === user.id}
                        onClick={() => void handleDeleteUser(user)}
                        type="button"
                      >
                        {workingUserId === user.id ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>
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

export default AdminUserManagementSection
