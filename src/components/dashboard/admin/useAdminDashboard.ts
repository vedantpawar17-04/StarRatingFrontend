import { useEffect, useMemo, useState } from 'react'
import { createManagedUser } from '../../../service/authApi'
import { deleteAdminUser, getAdminDashboardStats, getAdminUsers, updateAdminUser } from '../../../service/adminApi'
import { getStores } from '../../../service/storeApi'
import type {
  AdminDashboardStats,
  AuthSuccessData,
  ManagedUserPayload,
  ManagedUserUpdatePayload,
  UserDetailRecord,
  UserRole,
} from '../../../types/auth'
import type { StoreRecord } from '../../../types/store'
import { matchSearch, toEditForm } from './adminDashboardUtils'

const DEFAULT_STATS: AdminDashboardStats = {
  totalUsers: 0,
  totalStores: 0,
  totalRatings: 0,
}

const DEFAULT_USER_FORM: ManagedUserPayload = {
  name: '',
  email: '',
  address: '',
  password: '',
  role: 'USER',
}

export function useAdminDashboard (authState: AuthSuccessData | null, searchQuery: string) {
  const [stats, setStats] = useState<AdminDashboardStats>(DEFAULT_STATS)
  const [stores, setStores] = useState<StoreRecord[]>([])
  const [users, setUsers] = useState<UserDetailRecord[]>([])
  const [editingUserId, setEditingUserId] = useState<number | null>(null)
  const [editUserForm, setEditUserForm] = useState<ManagedUserUpdatePayload | null>(null)
  const [userRoleFilter, setUserRoleFilter] = useState<'ALL' | UserRole>('ALL')
  const [isLoadingDashboard, setIsLoadingDashboard] = useState(false)
  const [dashboardError, setDashboardError] = useState('')
  const [editUserError, setEditUserError] = useState('')
  const [editUserSuccess, setEditUserSuccess] = useState('')
  const [userForm, setUserForm] = useState<ManagedUserPayload>(DEFAULT_USER_FORM)
  const [userFormError, setUserFormError] = useState('')
  const [userFormSuccess, setUserFormSuccess] = useState('')
  const [isCreatingUser, setIsCreatingUser] = useState(false)
  const [workingUserId, setWorkingUserId] = useState<number | null>(null)

  const isAdmin = authState?.user.role === 'ADMIN'
  const accessToken = authState?.accessToken ?? ''
  const normalizedSearchQuery = searchQuery.trim().toLowerCase()

  useEffect(() => {
    if (!isAdmin || !accessToken) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStats(DEFAULT_STATS)
      setStores([])
      setUsers([])
      setEditingUserId(null)
      setEditUserForm(null)
      setDashboardError('')
      setEditUserError('')
      setEditUserSuccess('')
      setIsLoadingDashboard(false)
      return
    }

    async function loadDashboard () {
      setIsLoadingDashboard(true)
      setDashboardError('')

      try {
        const [dashboardStats, storeResponse, userResponse] = await Promise.all([
          getAdminDashboardStats(accessToken),
          getStores({ limit: 100 }),
          getAdminUsers(accessToken, { limit: 100 }),
        ])

        setStats(dashboardStats)
        setStores(storeResponse.stores)
        setUsers(userResponse.users)
      } catch (error) {
        setDashboardError(error instanceof Error ? error.message : 'Unable to load admin dashboard.')
      } finally {
        setIsLoadingDashboard(false)
      }
    }

    void loadDashboard()
  }, [accessToken, isAdmin])

  const filteredStores = useMemo(
    () =>
      stores.filter((store) =>
        matchSearch([store.name, store.email, store.address, store.averageRating?.toFixed(1)], normalizedSearchQuery),
      ),
    [normalizedSearchQuery, stores],
  )

  const filteredUsers = useMemo(
    () =>
      users.filter((user) => {
        const matchesRole = userRoleFilter === 'ALL' || user.role === userRoleFilter
        const matchesQuery = matchSearch(
          [user.name, user.email, user.address, user.role, user.storeOwnerRating?.toFixed(1)],
          normalizedSearchQuery,
        )

        return matchesRole && matchesQuery
      }),
    [normalizedSearchQuery, userRoleFilter, users],
  )

  async function handleCreateUser (event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setUserFormError('')
    setUserFormSuccess('')
    setIsCreatingUser(true)

    try {
      const response = await createManagedUser(userForm, accessToken)
      const createdUser = response.data.user
      setUsers((current) => [createdUser, ...current])
      setStats((current) => ({
        ...current,
        totalUsers: current.totalUsers + 1,
      }))
      setUserForm(DEFAULT_USER_FORM)
      setUserFormSuccess(`${createdUser.name} was added successfully.`)
    } catch (error) {
      setUserFormError(error instanceof Error ? error.message : 'Unable to create user.')
    } finally {
      setIsCreatingUser(false)
    }
  }

  function handleStartEditUser (user: UserDetailRecord) {
    setEditingUserId(user.id)
    setEditUserForm(toEditForm(user))
    setEditUserError('')
    setEditUserSuccess('')
  }

  function handleCancelEditUser () {
    setEditingUserId(null)
    setEditUserForm(null)
    setEditUserError('')
    setEditUserSuccess('')
  }

  async function handleSubmitEditUser (event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!editUserForm || editingUserId === null) {
      return
    }

    setEditUserError('')
    setEditUserSuccess('')
    setWorkingUserId(editingUserId)

    try {
      const updatedUser = await updateAdminUser(editingUserId, editUserForm, accessToken)

      setUsers((current) =>
        current.map((user) =>
          user.id === editingUserId
            ? { ...user, ...updatedUser }
            : user,
        ),
      )

      setStores((current) =>
        current.map((store) =>
          store.ownerId === editingUserId && updatedUser.role !== 'STORE_OWNER'
            ? { ...store, ownerId: null, owner: null }
            : store.ownerId === editingUserId && store.owner
              ? {
                  ...store,
                  owner: {
                    ...store.owner,
                    name: updatedUser.name,
                    email: updatedUser.email,
                    role: updatedUser.role === 'STORE_OWNER' ? 'STORE_OWNER' : store.owner.role,
                  },
                }
              : store,
        ),
      )

      setEditUserSuccess('User updated successfully.')
      setEditingUserId(null)
      setEditUserForm(null)
    } catch (error) {
      setEditUserError(error instanceof Error ? error.message : 'Unable to update user.')
    } finally {
      setWorkingUserId(null)
    }
  }

  async function handleDeleteUser (user: UserDetailRecord) {
    if (user.id === authState?.user.id) {
      setEditUserError('You cannot delete the currently signed-in admin account.')
      setEditUserSuccess('')
      return
    }

    const confirmed = window.confirm(`Delete ${user.name}? This will remove the user from active listings.`)

    if (!confirmed) {
      return
    }

    setEditUserError('')
    setEditUserSuccess('')
    setWorkingUserId(user.id)

    try {
      await deleteAdminUser(user.id, accessToken)

      setUsers((current) => current.filter((entry) => entry.id !== user.id))
      setStores((current) =>
        current.map((store) =>
          store.ownerId === user.id ? { ...store, ownerId: null, owner: null } : store,
        ),
      )
      setStats((current) => ({
        ...current,
        totalUsers: Math.max(0, current.totalUsers - 1),
      }))

      if (editingUserId === user.id) {
        handleCancelEditUser()
      }

      setEditUserSuccess(`${user.name} was deleted successfully.`)
    } catch (error) {
      setEditUserError(error instanceof Error ? error.message : 'Unable to delete user.')
    } finally {
      setWorkingUserId(null)
    }
  }

  return {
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
  }
}
