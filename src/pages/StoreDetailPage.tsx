import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  createRating,
  getStoreById,
  updateRatingForStore,
} from '../service/storeApi'
import type { AuthSuccessData } from '../types/auth'
import type { StoreRecord } from '../types/store'

type StoreDetailPageProps = {
  authState: AuthSuccessData | null
}

function StoreDetailPage ({ authState }: StoreDetailPageProps) {
  const { storeId } = useParams()
  const parsedStoreId = Number(storeId)
  const [store, setStore] = useState<StoreRecord | null>(null)
  const [selectedRating, setSelectedRating] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const isUser = authState?.user.role === 'USER'
  const feedbackKey = `store-feedback-${authState?.user.id ?? 'guest'}-${parsedStoreId}`

  useEffect(() => {
    if (!Number.isFinite(parsedStoreId)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setError('Invalid store selected.')
      setIsLoading(false)
      return
    }

    async function loadStore () {
      setIsLoading(true)
      setError('')

      try {
        const result = await getStoreById(parsedStoreId, authState?.user.id)
        setStore(result)
        setSelectedRating(result.userSubmittedRating ?? 0)
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : 'Unable to load store details.')
      } finally {
        setIsLoading(false)
      }
    }

    void loadStore()
  }, [authState?.user.id, parsedStoreId])

  useEffect(() => {
    if (!Number.isFinite(parsedStoreId)) {
      return
    }

    const savedFeedback = window.localStorage.getItem(feedbackKey)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFeedback(savedFeedback ?? '')
  }, [feedbackKey, parsedStoreId])

  async function handleSubmitRating (event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!authState || authState.user.role !== 'USER') {
      setError('Only signed-in users can rate stores.')
      return
    }

    if (!store) {
      setError('Store details are not available yet.')
      return
    }

    if (selectedRating < 1 || selectedRating > 5) {
      setError('Please choose a rating between 1 and 5.')
      return
    }

    setIsSubmitting(true)
    setError('')
    setStatus('')

    try {
      if (store.userSubmittedRating) {
        await updateRatingForStore(store.id, {
          userId: authState.user.id,
          rating: selectedRating,
        })
      } else {
        await createRating({
          userId: authState.user.id,
          storeId: store.id,
          rating: selectedRating,
        })
      }

      window.localStorage.setItem(feedbackKey, feedback)

      const refreshedStore = await getStoreById(store.id, authState.user.id)
      setStore(refreshedStore)
      setSelectedRating(refreshedStore.userSubmittedRating ?? selectedRating)
      setStatus('Your rating was saved successfully.')
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Unable to save your rating.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--brand-strong)]">
              Store Details
            </p>
            <h1 className="mt-3 text-4xl font-semibold text-[var(--text-main)]">
              {store?.name ?? 'Store Overview'}
            </h1>
          </div>

          <Link
            className="rounded-full border border-[var(--border-soft)] px-5 py-3 text-sm font-medium text-[var(--text-main)] transition hover:bg-[var(--surface-muted)]"
            to="/dashboard/user"
          >
            Back to Stores
          </Link>
        </div>

        {isLoading ? (
          <div className="mt-8 rounded-3xl bg-[var(--surface-muted)] p-5">
            <p className="text-sm text-[var(--text-soft)]">Loading store details...</p>
          </div>
        ) : null}

        {error ? (
          <div className="mt-8 rounded-3xl bg-[var(--surface-muted)] p-5">
            <p className="text-sm text-[var(--danger)]">{error}</p>
          </div>
        ) : null}

        {!isLoading && store ? (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6">
              <div className="rounded-[2rem] bg-[linear-gradient(135deg,#eaf4eb_0%,#dbe8dc_100%)] p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--brand-strong)]">
                      Trusted Store
                    </p>
                    <h2 className="mt-3 text-3xl font-semibold text-[var(--text-main)]">{store.name}</h2>
                  </div>

                  <div className="rounded-2xl bg-white/80 px-4 py-3 text-center shadow-sm">
                    <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-soft)]">Average</p>
                    <p className="mt-1 text-2xl font-semibold text-[var(--text-main)]">
                      {(store.averageRating ?? 0).toFixed(1)}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white/75 p-4">
                    <p className="text-sm text-[var(--text-soft)]">Email</p>
                    <p className="mt-2 font-medium text-[var(--text-main)]">{store.email}</p>
                  </div>
                  <div className="rounded-2xl bg-white/75 p-4">
                    <p className="text-sm text-[var(--text-soft)]">Total Ratings</p>
                    <p className="mt-2 font-medium text-[var(--text-main)]">{store.totalRatings ?? 0}</p>
                  </div>
                </div>

                <div className="mt-4 rounded-2xl bg-white/75 p-4">
                  <p className="text-sm text-[var(--text-soft)]">Address</p>
                  <p className="mt-2 font-medium text-[var(--text-main)]">{store.address}</p>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-[var(--border-soft)] bg-white p-6">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--brand-strong)]">
                Rate This Store
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-[var(--text-main)]">Your rating and feedback</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--text-soft)]">
                Choose a score from 1 to 5. Your written feedback is saved locally in this browser for now.
              </p>

              {isUser ? (
                <form className="mt-6 space-y-5" onSubmit={(event) => void handleSubmitRating(event)}>
                  <div>
                    <p className="text-sm font-medium text-[var(--text-main)]">Select rating</p>
                    <div className="mt-3 flex flex-wrap gap-3">
                      {Array.from({ length: 5 }, (_, index) => {
                        const value = index + 1
                        const isActive = value <= selectedRating

                        return (
                          <button
                            className={`flex h-11 w-11 items-center justify-center rounded-full border text-lg transition ${
                              isActive
                                ? 'border-amber-400 bg-amber-50 text-amber-500'
                                : 'border-[var(--border-soft)] bg-white text-slate-400 hover:border-amber-300'
                            }`}
                            key={value}
                            onClick={() => setSelectedRating(value)}
                            type="button"
                          >
                            ★
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <label className="block space-y-2">
                    <span className="text-sm font-medium text-[var(--text-main)]">Feedback</span>
                    <textarea
                      className="min-h-36 w-full rounded-3xl border border-[var(--border-soft)] bg-[var(--surface)] px-4 py-4 outline-none transition focus:border-[var(--brand)]"
                      onChange={(event) => setFeedback(event.target.value)}
                      placeholder="Write what you liked, what could improve, and anything other shoppers should know."
                      value={feedback}
                    />
                  </label>

                  {status ? <p className="text-sm font-medium text-[var(--brand-strong)]">{status}</p> : null}

                  <button
                    className="w-full rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--brand-strong)] disabled:cursor-not-allowed disabled:opacity-70"
                    disabled={isSubmitting}
                    type="submit"
                  >
                    {isSubmitting ? 'Saving...' : store.userSubmittedRating ? 'Update Rating' : 'Submit Rating'}
                  </button>
                </form>
              ) : (
                <div className="mt-6 rounded-3xl bg-[var(--surface-muted)] p-5">
                  <p className="text-sm text-[var(--text-soft)]">
                    Sign in as a normal user to rate this store and write feedback.
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : null}
    </section>
  )
}

export default StoreDetailPage
