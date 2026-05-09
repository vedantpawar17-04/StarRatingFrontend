import { useState } from 'react'
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginUser } from '../../service/authApi'
import { getPostAuthPath } from '../../types/auth'
import type { AuthSuccessData, LoginPayload, UserRole } from '../../types/auth'
import AuthCard from './AuthCard'
import PasswordInput from './PasswordInput'

type LoginFormProps = {
  onSuccess: (data: AuthSuccessData) => void
}

function FieldIcon ({ children }: { children: ReactNode }) {
  return (
    <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-l-2xl border border-r-0 border-[var(--border-soft)] bg-white text-[#27466f]">
      {children}
    </span>
  )
}

function UserIcon () {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5Z" />
    </svg>
  )
}

function RoleIcon () {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M16 11a4 4 0 1 0-4-4 4 4 0 0 0 4 4ZM8 13a3 3 0 1 0-3-3 3 3 0 0 0 3 3Zm8 1c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4ZM8 15c-.38 0-.8.02-1.24.05A5.49 5.49 0 0 1 9 19v1H2v-1c0-2.21 3.13-4 6-4Z" />
    </svg>
  )
}

type LoginFormState = Omit<LoginPayload, 'role'> & {
  role: '' | UserRole
}

const roleOptions: Array<{ value: UserRole, label: string }> = [
  { value: 'USER', label: 'User - Rate and review stores' },
  { value: 'STORE_OWNER', label: 'Store Owner - Manage store listings' },
  { value: 'ADMIN', label: 'Admin - Access admin dashboard' },
]

function LoginForm ({ onSuccess }: LoginFormProps) {
  const navigate = useNavigate()
  const [formData, setFormData] = useState<LoginFormState>({
    email: '',
    password: '',
    role: '',
  })
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit (event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    if (!formData.role) {
      setError('Please select your role before logging in.')
      return
    }

    const payload: LoginPayload = {
      email: formData.email,
      password: formData.password,
      role: formData.role,
    }

    setIsSubmitting(true)

    try {
      const response = await loginUser(payload)

      if (response.data.user.role !== payload.role) {
        throw new Error('Selected role does not match this account.')
      }

      onSuccess(response.data)
      navigate(getPostAuthPath(response.data.user.role))
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Login failed.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthCard
    >
      <form className="space-y-6" onSubmit={handleSubmit}>
        <label className="block space-y-2">
          <span className="text-sm font-semibold text-[#1c3e67]">Email Address</span>
          <div className="flex">
            <FieldIcon>
              <UserIcon />
            </FieldIcon>
            <input
              className="h-13 w-full rounded-r-2xl border border-[var(--border-soft)] bg-white px-4 text-[var(--text-main)] outline-none transition placeholder:text-slate-400 focus:border-[#2d7ff9]"
              onChange={(event) => setFormData((current) => ({ ...current, email: event.target.value }))}
              placeholder="Enter your email address"
              required
              type="email"
              value={formData.email}
            />
          </div>
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-semibold text-[#1c3e67]">Password</span>
          <PasswordInput
            inputClassName="text-[var(--text-main)]"
            onChange={(event) => setFormData((current) => ({ ...current, password: event.target.value }))}
            placeholder="Enter your password"
            required
            value={formData.password}
            variant="auth"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-semibold text-[#1c3e67]">Role</span>
          <div className="flex">
            <FieldIcon>
              <RoleIcon />
            </FieldIcon>
            <select
              className="h-13 w-full rounded-r-2xl border border-[var(--border-soft)] bg-white px-4 text-[var(--text-main)] outline-none transition focus:border-[#2d7ff9]"
              onChange={(event) => setFormData((current) => ({
                ...current,
                role: event.target.value as LoginFormState['role'],
              }))}
              required
              value={formData.role}
            >
              <option disabled value="">Select your role</option>
              {roleOptions.map((roleOption) => (
                <option key={roleOption.value} value={roleOption.value}>
                  {roleOption.label}
                </option>
              ))}
            </select>
          </div>
        </label>

        <p className="text-sm text-[var(--text-soft)]">
          Sign in to rate stores, discover top-rated businesses, and keep your review activity in one place.
        </p>

        {error ? <p className="text-sm font-medium text-[var(--danger)]">{error}</p> : null}

        <button
          className="w-full rounded-full bg-[linear-gradient(135deg,#2d7ff9_0%,#1e63ea_100%)] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(45,127,249,0.28)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? 'Signing in...' : 'Log In'}
        </button>
      </form>
    </AuthCard>
  )
}

export default LoginForm
