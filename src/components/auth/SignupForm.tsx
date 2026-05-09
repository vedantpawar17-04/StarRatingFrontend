import { useState } from 'react'
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { registerUser } from '../../service/authApi'
import { getPostAuthPath } from '../../types/auth'
import type { AuthSuccessData, SignupPayload } from '../../types/auth'
import AuthCard from './AuthCard'
import PasswordInput from './PasswordInput'

type SignupFormProps = {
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

function MailIcon () {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Zm0 3.24-7.38 4.62a1.2 1.2 0 0 1-1.24 0L4 8.24V7l7.38 4.61a1.2 1.2 0 0 0 1.24 0L20 7Z" />
    </svg>
  )
}

function LocationIcon () {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 10.5A3.5 3.5 0 1 1 15.5 9 3.5 3.5 0 0 1 12 12.5Z" />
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

function SignupForm ({ onSuccess }: SignupFormProps) {
  const navigate = useNavigate()
  const [formData, setFormData] = useState<SignupPayload>({
    name: '',
    email: '',
    address: '',
    password: '',
    role: 'USER',
  })
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit (event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      const response = await registerUser(formData)
      onSuccess(response.data)
      navigate(getPostAuthPath(response.data.user.role))
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Sign up failed.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthCard
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <label className="block space-y-2">
          <span className="text-sm font-semibold text-[#1c3e67]">Full Name</span>
          <div className="flex">
            <FieldIcon>
              <UserIcon />
            </FieldIcon>
            <input
              className="h-13 w-full rounded-r-2xl border border-[var(--border-soft)] bg-white px-4 text-[var(--text-main)] outline-none transition placeholder:text-slate-400 focus:border-[#2d7ff9]"
              onChange={(event) => setFormData((current) => ({ ...current, name: event.target.value }))}
              placeholder="Enter your full name"
              required
              type="text"
              value={formData.name}
            />
          </div>
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-semibold text-[#1c3e67]">Email Address</span>
          <div className="flex">
            <FieldIcon>
              <MailIcon />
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
          <span className="text-sm font-semibold text-[#1c3e67]">Address</span>
          <div className="flex">
            <FieldIcon>
              <LocationIcon />
            </FieldIcon>
            <input
              className="h-13 w-full rounded-r-2xl border border-[var(--border-soft)] bg-white px-4 text-[var(--text-main)] outline-none transition placeholder:text-slate-400 focus:border-[#2d7ff9]"
              onChange={(event) => setFormData((current) => ({ ...current, address: event.target.value }))}
              placeholder="Enter your address"
              required
              type="text"
              value={formData.address}
            />
          </div>
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-semibold text-[#1c3e67]">Account Role</span>
          <div className="flex">
            <FieldIcon>
              <RoleIcon />
            </FieldIcon>
            <select
              className="h-13 w-full rounded-r-2xl border border-[var(--border-soft)] bg-white px-4 text-[var(--text-main)] outline-none transition focus:border-[#2d7ff9]"
              onChange={(event) => setFormData((current) => ({
                ...current,
                role: event.target.value as 'USER' | 'STORE_OWNER',
              }))}
              value={formData.role}
            >
              <option value="USER">User - Rate and review stores</option>
              <option value="STORE_OWNER">Store Owner - Manage store listings</option>
            </select>
          </div>
          <span className="text-xs text-[var(--text-soft)]">
            Choose the role that matches how you want to use the platform. Admin signup is not available here.
          </span>
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-semibold text-[#1c3e67]">Password</span>
          <PasswordInput
            inputClassName="text-[var(--text-main)]"
            onChange={(event) => setFormData((current) => ({ ...current, password: event.target.value }))}
            placeholder="Create a secure password"
            required
            value={formData.password}
            variant="auth"
          />
          <span className="text-xs text-[var(--text-soft)]">
            8 to 16 characters, at least one uppercase letter and one special character.
          </span>
        </label>

        {error ? <p className="text-sm font-medium text-[var(--danger)]">{error}</p> : null}

        <button
          className="w-full rounded-full bg-[linear-gradient(135deg,#2d7ff9_0%,#1e63ea_100%)] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(45,127,249,0.28)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? 'Creating account...' : 'Sign Up'}
        </button>
      </form>
    </AuthCard>
  )
}

export default SignupForm
