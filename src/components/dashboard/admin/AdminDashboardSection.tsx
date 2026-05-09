import AdminCreateAccountSection from './AdminCreateAccountSection'
import AdminOverviewSection from './AdminOverviewSection'
import AdminStoreListSection from './AdminStoreListSection'
import AdminUserManagementSection from './AdminUserManagementSection'
import { useAdminDashboard } from './useAdminDashboard'
import type { AuthSuccessData } from '../../../types/auth'

type AdminDashboardSectionProps = {
  authState: AuthSuccessData | null
  searchQuery: string
}

function AdminDashboardSection ({ authState, searchQuery }: AdminDashboardSectionProps) {
  const {
    dashboardError,
    editUserError,
    editingUserId,
    editUserForm,
    editUserSuccess,
    filteredStores,
    filteredUsers,
    handleCancelEditUser,
    handleCreateUser,
    handleDeleteUser,
    handleStartEditUser,
    handleSubmitEditUser,
    isAdmin,
    isCreatingUser,
    isLoadingDashboard,
    setEditUserForm,
    setUserForm,
    setUserRoleFilter,
    stats,
    stores,
    userForm,
    userFormError,
    userFormSuccess,
    userRoleFilter,
    workingUserId,
  } = useAdminDashboard(authState, searchQuery)

  if (!isAdmin || !authState) {
    return (
      <div className="mt-8 rounded-3xl bg-[var(--surface-muted)] p-5">
        <p className="text-sm text-[var(--text-soft)]">
          Sign in with an admin account to manage users, stores, and platform statistics.
        </p>
      </div>
    )
  }

  return (
    <div className="mt-8 space-y-8">
      <AdminOverviewSection
        authState={authState}
        dashboardError={dashboardError}
        stats={stats}
      />
      <AdminCreateAccountSection
        isCreatingUser={isCreatingUser}
        onSubmit={handleCreateUser}
        setUserForm={setUserForm}
        userForm={userForm}
        userFormError={userFormError}
        userFormSuccess={userFormSuccess}
      />
      <AdminStoreListSection
        filteredStores={filteredStores}
        isLoadingDashboard={isLoadingDashboard}
        stores={stores}
      />
      <AdminUserManagementSection
        editUserError={editUserError}
        editingUserId={editingUserId}
        editUserForm={editUserForm}
        editUserSuccess={editUserSuccess}
        filteredUsers={filteredUsers}
        handleCancelEditUser={handleCancelEditUser}
        handleDeleteUser={handleDeleteUser}
        handleStartEditUser={handleStartEditUser}
        handleSubmitEditUser={handleSubmitEditUser}
        isLoadingDashboard={isLoadingDashboard}
        setEditUserForm={setEditUserForm}
        setUserRoleFilter={setUserRoleFilter}
        userRoleFilter={userRoleFilter}
        workingUserId={workingUserId}
      />
    </div>
  )
}
export default AdminDashboardSection
