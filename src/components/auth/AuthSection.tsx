import { Link } from 'react-router-dom'
import LoginForm from './LoginForm'
import SignupForm from './SignupForm'
import type { AuthMode, AuthSuccessData } from '../../types/auth'

type AuthSectionProps = {
  mode: AuthMode
  onSuccess: (data: AuthSuccessData) => void
}

function AuthSection ({ mode, onSuccess }: AuthSectionProps) {
  const isLogin = mode === 'login'

  return (
    <section className="relative mx-auto flex min-h-[calc(100vh-8rem)] w-full max-w-7xl items-center justify-center overflow-hidden px-6 py-12">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(45,127,249,0.12),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(30,99,234,0.14),transparent_34%),linear-gradient(180deg,#f6f9ff_0%,#eef4ff_42%,#f7f4ed_100%)]" />
      <div className="absolute left-8 top-14 -z-10 h-32 w-32 rounded-full bg-[#b9d6ff]/35 blur-3xl" />
      <div className="absolute bottom-16 right-10 -z-10 h-40 w-40 rounded-full bg-[#a7c7ff]/30 blur-3xl" />

      <div className="flex w-full max-w-2xl flex-col items-center">
        <div className="w-full">
          {isLogin ? <LoginForm onSuccess={onSuccess} /> : <SignupForm onSuccess={onSuccess} />}
        </div>

        <p className="mt-6 text-center text-sm text-[var(--text-soft)]">
          Need an admin account?{' '}
          <Link className="font-semibold text-[#1e63ea] hover:underline" to="/admin/create">
            Create admin here
          </Link>
        </p>
      </div>
    </section>
  )
}

export default AuthSection
