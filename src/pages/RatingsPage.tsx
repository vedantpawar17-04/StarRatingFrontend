import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getStores } from '../service/storeApi'
import type { AuthSuccessData } from '../types/auth'
import type { StoreRecord } from '../types/store'

type RatingsPageProps = {
  authState: AuthSuccessData | null
}

function renderStars (rating: number) {
  return Array.from({ length: 5 }, (_, index) => {
    const isActive = index < rating

    return (
      <span
        className={isActive ? 'text-amber-400' : 'text-slate-300'}
        key={index}
      >
        ★
      </span>
    )
  })
}

function RatingsPage ({ authState }: RatingsPageProps) {
  const [ratedStores, setRatedStores] = useState<StoreRecord[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const isUser = authState?.user.role === 'USER'
  const userId = authState?.user.id

  useEffect(() => {
    if (!userId || !isUser) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRatedStores([])
      setIsLoading(false)
      setError('')
      return
    }

    async function loadRatedStores () {
      setIsLoading(true)
      setError('')

      try {
        const response = await getStores({ userId })
        const filteredStores = response.stores.filter((store) => store.userSubmittedRating != null)
        setRatedStores(filteredStores)
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : 'Unable to load your ratings.')
      } finally {
        setIsLoading(false)
      }
    }

    void loadRatedStores()
  }, [isUser, userId])

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-16">
      <div className="rounded-[2rem] border border-[var(--border-soft)] bg-[var(--surface)] p-8 shadow-lg shadow-[var(--shadow-tint)]">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--brand-strong)]">
          Ratings
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-[var(--text-main)]">Your Ratings</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--text-soft)]">
          Review the stores you have already rated and jump back into any store to update your score.
        </p>

        {isUser && authState ? (
          <>
            <div className="mt-8 rounded-3xl bg-[var(--surface-muted)] p-5">
              <p className="text-sm text-[var(--text-soft)]">Signed in user</p>
              <p className="mt-2 text-xl font-semibold text-[var(--text-main)]">{authState.user.name}</p>
              <p className="mt-1 text-sm text-[var(--text-soft)]">
                {ratedStores.length} {ratedStores.length === 1 ? 'store rated' : 'stores rated'}
              </p>
            </div>

            <div className="mt-8 space-y-6">
              {error ? (
                <div className="rounded-3xl bg-[var(--surface-muted)] p-5">
                  <p className="text-sm text-[var(--danger)]">{error}</p>
                </div>
              ) : null}

              {isLoading ? (
                <div className="rounded-3xl bg-[var(--surface-muted)] p-5">
                  <p className="text-sm text-[var(--text-soft)]">Loading your ratings...</p>
                </div>
              ) : null}

              {!isLoading && !error && ratedStores.length === 0 ? (
                <div className="rounded-3xl bg-[var(--surface-muted)] p-5">
                  <p className="text-sm text-[var(--text-soft)]">
                    You have not rated any stores yet. Open a store from your dashboard to submit your first rating.
                  </p>
                </div>
              ) : null}

              {!isLoading && !error && ratedStores.length > 0 ? (
                <div className="grid gap-6 lg:grid-cols-2">
                  {ratedStores.map((store) => (
                    <article
                      className="rounded-[2rem] border border-[var(--border-soft)] bg-white p-6 shadow-[0_18px_40px_rgba(60,80,60,0.08)]"
                      key={store.id}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--brand-strong)]">
                            Store #{store.id}
                          </p>
                          <h2 className="mt-3 text-2xl font-semibold text-[var(--text-main)]">{store.name}</h2>
                        </div>

                        <div className="rounded-full bg-[var(--surface-muted)] px-4 py-2 text-sm font-semibold text-[var(--text-main)]">
                          Your rating: {store.userSubmittedRating}/5
                        </div>
                      </div>

                      <div className="mt-4 flex items-center gap-1 text-xl">
                        {renderStars(store.userSubmittedRating ?? 0)}
                      </div>

                      <div className="mt-5 grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl bg-[var(--surface-muted)] p-4">
                          <p className="text-sm text-[var(--text-soft)]">Store average</p>
                          <p className="mt-2 text-lg font-semibold text-[var(--text-main)]">
                            {(store.averageRating ?? 0).toFixed(1)}
                          </p>
                        </div>

                        <div className="rounded-2xl bg-[var(--surface-muted)] p-4">
                          <p className="text-sm text-[var(--text-soft)]">Total ratings</p>
                          <p className="mt-2 text-lg font-semibold text-[var(--text-main)]">{store.totalRatings ?? 0}</p>
                        </div>
                      </div>

                      <p className="mt-5 text-sm leading-6 text-[var(--text-soft)]">{store.address}</p>
                      <p className="mt-2 text-sm text-[var(--text-soft)]">{store.email}</p>

                      <div className="mt-6 flex flex-wrap gap-3">
                        <Link
                          className="inline-flex items-center justify-center rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--brand-strong)]"
                          to={`/stores/${store.id}`}
                        >
                          Update Rating
                        </Link>
                        <Link
                          className="inline-flex items-center justify-center rounded-full border border-[var(--border-soft)] px-5 py-3 text-sm font-medium text-[var(--text-main)] transition hover:bg-[var(--surface-muted)]"
                          to="/dashboard/user"
                        >
                          Browse More Stores
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              ) : null}
            </div>
          </>
        ) : (
          <div className="mt-8 rounded-3xl bg-[var(--surface-muted)] p-5">
            <p className="text-sm text-[var(--text-soft)]">
              Ratings are available only for signed-in users with the `USER` role.
            </p>
          </div>
        )}

        <div className="mt-8">
          <Link
            className="rounded-full border border-[var(--border-soft)] px-5 py-3 text-sm font-medium text-[var(--text-main)] transition hover:bg-[var(--surface-muted)]"
            to="/dashboard/user"
          >
            Back to Store
          </Link>
        </div>
      </div>
    </section>
  )
}

export default RatingsPage
