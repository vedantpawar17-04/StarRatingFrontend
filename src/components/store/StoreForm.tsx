import { useState } from 'react'
import type { StorePayload, StoreRecord } from '../../types/store'

type StoreFormProps = {
  initialValues?: StorePayload
  isSubmitting?: boolean
  onSubmit: (payload: StorePayload) => Promise<void> | void
  submitLabel: string
}

function StoreForm ({
  initialValues = { name: '', email: '', address: '' },
  isSubmitting = false,
  onSubmit,
  submitLabel,
}: StoreFormProps) {
  const [formData, setFormData] = useState<StorePayload>(initialValues)
  const [error, setError] = useState('')

  async function handleSubmit (event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    try {
      await onSubmit(formData)
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Store action failed.')
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <label className="block space-y-2">
        <span className="text-sm font-medium text-[var(--text-main)]">Store Name</span>
        <input
          className="w-full rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-muted)] px-4 py-3 outline-none transition focus:border-[var(--brand)]"
          onChange={(event) => setFormData((current) => ({ ...current, name: event.target.value }))}
          required
          type="text"
          value={formData.name}
        />
      </label>

      <label className="block space-y-2">
        <span className="text-sm font-medium text-[var(--text-main)]">Store Email</span>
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

      {error ? <p className="text-sm text-[var(--danger)]">{error}</p> : null}

      <button
        className="w-full rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-medium text-white transition hover:bg-[var(--brand-strong)] disabled:cursor-not-allowed disabled:opacity-70"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? 'Saving...' : submitLabel}
      </button>
    </form>
  )
}

export function storeToPayload (store: StoreRecord): StorePayload {
  return {
    name: store.name,
    email: store.email,
    address: store.address,
    ownerId: store.ownerId ?? undefined,
  }
}

export default StoreForm
