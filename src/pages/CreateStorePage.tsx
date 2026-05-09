import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import StoreForm from '../components/store/StoreForm'
import { createStore } from '../service/storeApi'
import type { AuthSuccessData } from '../types/auth'

type CreateStorePageProps = {
  authState: AuthSuccessData | null
}

function CreateStorePage ({ authState }: CreateStorePageProps) {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const isOwner = authState?.user.role === 'STORE_OWNER'

  async function handleCreateStore (payload: { name: string; email: string; address: string }) {
    if (!authState || authState.user.role !== 'STORE_OWNER') {
      throw new Error('Only store owners can create a store.')
    }

    setIsSubmitting(true)

    try {
      await createStore({
        ...payload,
        ownerId: authState.user.id,
      })

      navigate('/dashboard/store-owner')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-16">
      <div className="mx-auto max-w-xl rounded-[2rem] border border-[var(--border-soft)] bg-[var(--surface)] p-8 shadow-lg shadow-[var(--shadow-tint)]">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--brand-strong)]">
              Store Creation
            </p>
            <h1 className="mt-3 text-3xl font-semibold text-[var(--text-main)]">Create a new store</h1>
          </div>

          <Link
            className="rounded-full border border-[var(--border-soft)] px-4 py-2 text-sm font-medium text-[var(--text-main)] transition hover:bg-[var(--surface-muted)]"
            to="/dashboard/store-owner"
          >
            Back
          </Link>
        </div>

        {isOwner ? (
          <StoreForm isSubmitting={isSubmitting} onSubmit={handleCreateStore} submitLabel="Create Store" />
        ) : (
          <div className="rounded-3xl bg-[var(--surface-muted)] p-5">
            <p className="text-sm text-[var(--text-soft)]">
              Only a signed-in store owner can open this page and create a store.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default CreateStorePage
