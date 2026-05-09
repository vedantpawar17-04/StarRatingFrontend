import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createAdminUser } from '../../service/authApi'
import { getDashboardPath } from '../../types/auth'
import type { AdminCreatePayload, AuthSuccessData } from '../../types/auth'
import AuthCard from './AuthCard'
import PasswordInput from './PasswordInput'

type AdminCreateFormProps = {
  onSuccess: (data: AuthSuccessData) => void
}

function AdminCreateForm ({ onSuccess }: AdminCreateFormProps) {
  const navigate = useNavigate()
  const [formData, setFormData] = useState<AdminCreatePayload>({
    name: '',
    email: '',
    address: '',
    password: '',
    role: 'ADMIN',
  })
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit (event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      const response = await createAdminUser(formData)
      onSuccess(response.data)
      navigate(getDashboardPath(response.data.user.role))
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Admin creation failed.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="mx-auto flex w-full max-w-7xl flex-col items-center px-6 py-16">
      <div className="mb-8 flex w-full max-w-xl items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--brand-strong)]">
            Admin Setup
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-[var(--text-main)]">
            Create an admin account
          </h1>
        </div>

        <Link
          className="rounded-full border border-[var(--border-soft)] px-4 py-2 text-sm font-medium text-[var(--text-main)] transition hover:bg-[var(--surface-muted)]"
          to="/"
        >
          Back
        </Link>
      </div>

      <div className="w-full max-w-xl">
        <AuthCard>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <label className="block space-y-2">
              <span className="text-sm font-medium text-[var(--text-main)]">Full Name</span>
              <input
                className="w-full rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-muted)] px-4 py-3 outline-none transition focus:border-[var(--brand)]"
                onChange={(event) => setFormData((current) => ({ ...current, name: event.target.value }))}
                required
                type="text"
                value={formData.name}
              />
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-medium text-[var(--text-main)]">Email</span>
              <input
                className="w-full rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-muted)] px-4 py-3 outline-none transition focus:border-[var(--brand)]"
                onChange={(event) => setFormData((current) => ({ ...current, email: event.target.value }))}
                required
                type="email"
                value={formData.email}
              />
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-medium text-[var(--text-main)]">Address</span>
              <input
                className="w-full rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-muted)] px-4 py-3 outline-none transition focus:border-[var(--brand)]"
                onChange={(event) => setFormData((current) => ({ ...current, address: event.target.value }))}
                required
                type="text"
                value={formData.address}
              />
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-medium text-[var(--text-main)]">Role</span>
              <input
                className="w-full rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-muted)] px-4 py-3 text-[var(--text-soft)] outline-none"
                disabled
                type="text"
                value="ADMIN"
              />
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-medium text-[var(--text-main)]">Password</span>
              <PasswordInput
                inputClassName="text-[var(--text-main)]"
                onChange={(event) => setFormData((current) => ({ ...current, password: event.target.value }))}
                required
                value={formData.password}
              />
              <span className="text-xs text-[var(--text-soft)]">
                8 to 16 characters, at least one uppercase letter and one special character.
              </span>
            </label>

            {error ? <p className="text-sm text-[var(--danger)]">{error}</p> : null}

            <button
              className="w-full rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-medium text-white transition hover:bg-[var(--brand-strong)] disabled:cursor-not-allowed disabled:opacity-70"
              disabled={isSubmitting}
              type="submit"
            >
              {isSubmitting ? 'Creating admin...' : 'Create Admin'}
            </button>
          </form>
        </AuthCard>
      </div>
    </section>
  )
}

export default AdminCreateForm
