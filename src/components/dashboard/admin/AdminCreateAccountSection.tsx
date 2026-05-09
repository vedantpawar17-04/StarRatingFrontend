import type { ManagedUserPayload } from '../../../types/auth'
import PasswordInput from '../../auth/PasswordInput'

type AdminCreateAccountSectionProps = {
  isCreatingUser: boolean
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => Promise<void>
  setUserForm: React.Dispatch<React.SetStateAction<ManagedUserPayload>>
  userForm: ManagedUserPayload
  userFormError: string
  userFormSuccess: string
}

function AdminCreateAccountSection ({
  isCreatingUser,
  onSubmit,
  setUserForm,
  userForm,
  userFormError,
  userFormSuccess,
}: AdminCreateAccountSectionProps) {
  return (
    <section className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--surface)] p-8 shadow-lg shadow-[var(--shadow-tint)]">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--brand-strong)]">Create Account</p>
        <h3 className="mt-3 text-2xl font-semibold text-[var(--text-main)]">Add a user or store owner from one form</h3>
        <p className="mt-2 text-sm text-[var(--text-soft)]">
          Choose the role as `USER` or `STORE_OWNER` and create the account in a single step.
        </p>
      </div>

      <form className="mt-6 grid gap-4 md:grid-cols-2" onSubmit={(event) => void onSubmit(event)}>
        <label className="block space-y-2">
          <span className="text-sm font-medium text-[var(--text-main)]">Name</span>
          <input
            className="w-full rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-muted)] px-4 py-3 outline-none transition focus:border-[var(--brand)]"
            onChange={(event) => setUserForm((current) => ({ ...current, name: event.target.value }))}
            required
            type="text"
            value={userForm.name}
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-medium text-[var(--text-main)]">Email</span>
          <input
            className="w-full rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-muted)] px-4 py-3 outline-none transition focus:border-[var(--brand)]"
            onChange={(event) => setUserForm((current) => ({ ...current, email: event.target.value }))}
            required
            type="email"
            value={userForm.email}
          />
        </label>

        <label className="block space-y-2 md:col-span-2">
          <span className="text-sm font-medium text-[var(--text-main)]">Address</span>
          <input
            className="w-full rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-muted)] px-4 py-3 outline-none transition focus:border-[var(--brand)]"
            onChange={(event) => setUserForm((current) => ({ ...current, address: event.target.value }))}
            required
            type="text"
            value={userForm.address}
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-medium text-[var(--text-main)]">Role</span>
          <select
            className="w-full rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-muted)] px-4 py-3 outline-none transition focus:border-[var(--brand)]"
            onChange={(event) =>
              setUserForm((current) => ({
                ...current,
                role: event.target.value as ManagedUserPayload['role'],
              }))}
            value={userForm.role}
          >
            <option value="USER">User</option>
            <option value="STORE_OWNER">Store Owner</option>
          </select>
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-medium text-[var(--text-main)]">Password</span>
          <PasswordInput
            inputClassName="text-[var(--text-main)]"
            onChange={(event) => setUserForm((current) => ({ ...current, password: event.target.value }))}
            required
            value={userForm.password}
          />
        </label>

        <div className="md:col-span-2">
          {userFormError ? <p className="text-sm text-[var(--danger)]">{userFormError}</p> : null}
          {userFormSuccess ? <p className="text-sm text-[var(--brand-strong)]">{userFormSuccess}</p> : null}
        </div>

        <div className="md:col-span-2">
          <button
            className="w-full rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-medium text-white transition hover:bg-[var(--brand-strong)] disabled:cursor-not-allowed disabled:opacity-70"
            disabled={isCreatingUser}
            type="submit"
          >
            {isCreatingUser ? 'Creating account...' : 'Add Account'}
          </button>
        </div>
      </form>
    </section>
  )
}

export default AdminCreateAccountSection
