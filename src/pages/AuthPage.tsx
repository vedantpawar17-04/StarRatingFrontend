import AuthSection from '../components/auth/AuthSection'
import type { AuthMode, AuthSuccessData } from '../types/auth'

type AuthPageProps = {
  mode: AuthMode
  onSuccess: (data: AuthSuccessData) => void
}

function AuthPage ({ mode, onSuccess }: AuthPageProps) {
  return <AuthSection mode={mode} onSuccess={onSuccess} />
}

export default AuthPage
