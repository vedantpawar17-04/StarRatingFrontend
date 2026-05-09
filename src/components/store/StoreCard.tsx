import { Link } from 'react-router-dom'
import type { StoreRecord } from '../../types/store'

type StoreCardProps = {
  store: StoreRecord
}

function renderStars (rating: number) {
  const fullStars = Math.round(rating)

  return Array.from({ length: 5 }, (_, index) => (
    <span
      className={index < fullStars ? 'text-amber-400' : 'text-slate-300'}
      key={index}
    >
      ★
    </span>
  ))
}

function StoreCard ({ store }: StoreCardProps) {
  const averageRating = store.averageRating ?? 0
  const totalRatings = store.totalRatings ?? 0

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[2rem] border border-[var(--border-soft)] bg-white shadow-[0_20px_45px_rgba(60,80,60,0.08)] transition hover:-translate-y-1 hover:shadow-[0_24px_54px_rgba(60,80,60,0.12)]">
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="mt-3 text-xl font-semibold text-[var(--text-main)]">{store.name}</h3>
          </div>

          <div className="rounded-full bg-[var(--surface-muted)] px-3 py-1 text-sm font-semibold text-[var(--text-main)]">
            {averageRating.toFixed(1)}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-1 text-lg">
          {renderStars(averageRating)}
        </div>

        <p className="mt-2 text-sm text-[var(--text-soft)]">
          {totalRatings} {totalRatings === 1 ? 'rating' : 'ratings'}
        </p>
        <p className="mt-4 text-sm leading-6 text-[var(--text-soft)]">{store.address}</p>
        <div className="mt-6">
          <Link
            className="inline-flex w-full items-center justify-center rounded-full border border-[var(--brand)] px-5 py-3 text-sm font-semibold text-[var(--brand-strong)] transition hover:bg-[var(--surface-muted)]"
            to={`/stores/${store.id}`}
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  )
}

export default StoreCard
