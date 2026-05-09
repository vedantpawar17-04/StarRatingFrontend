import AdminCreateForm from '../components/auth/AdminCreateForm'
import type { AuthSuccessData } from '../types/auth'

type AdminCreatePageProps = {
  onSuccess: (data: AuthSuccessData) => void
}

function AdminCreatePage ({ onSuccess }: AdminCreatePageProps) {
  return <AdminCreateForm onSuccess={onSuccess} />
}

export default AdminCreatePage
