function HeroSection () {
  return (
    <main className="relative overflow-hidden">
      <section className="mx-auto grid min-h-[calc(100vh-168px)] w-full max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8">
          <div className="inline-flex rounded-full border border-[var(--border-soft)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--text-soft)] shadow-sm">
            Discover trusted stores before you shop
          </div>

          <div className="space-y-5">
            <h1 className="max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Smarter store ratings with a calm, clear shopping experience.
            </h1>
            <p className="max-w-xl text-base leading-7 text-[var(--text-soft)] sm:text-lg">
              Browse store reviews, compare seller trust, and explore ratings in one
              simple place designed to help people make confident buying decisions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button className="rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-medium text-white shadow-lg shadow-[var(--shadow-tint)] transition hover:bg-[var(--brand-strong)]">
              Explore Ratings
            </button>
            <button className="rounded-full border border-[var(--border-soft)] bg-[var(--surface)] px-6 py-3 text-sm font-medium text-[var(--text-main)] transition hover:bg-[var(--surface-muted)]">
              View Top Stores
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-8 top-8 h-36 w-36 rounded-full bg-[var(--accent)]/50 blur-3xl"></div>
          <div className="absolute -right-2 bottom-8 h-40 w-40 rounded-full bg-[var(--brand)]/25 blur-3xl"></div>

          <div className="relative rounded-[2rem] border border-[var(--border-soft)] bg-[var(--surface)] p-6 shadow-2xl shadow-[var(--shadow-tint)]">
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-[var(--text-soft)]">Top Rated This Week</p>
                  <h2 className="mt-2 text-2xl font-semibold">DailyMart</h2>
                </div>
                <div className="rounded-full bg-[var(--surface-muted)] px-4 py-2 text-sm font-medium text-[var(--brand-strong)]">
                  4.9/5
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-[var(--surface-muted)] p-4">
                  <p className="text-sm text-[var(--text-soft)]">Reviews</p>
                  <p className="mt-2 text-2xl font-semibold">12.4k</p>
                </div>
                <div className="rounded-2xl bg-[var(--surface-muted)] p-4">
                  <p className="text-sm text-[var(--text-soft)]">Trusted By</p>
                  <p className="mt-2 text-2xl font-semibold">8.1k</p>
                </div>
                <div className="rounded-2xl bg-[var(--surface-muted)] p-4">
                  <p className="text-sm text-[var(--text-soft)]">Categories</p>
                  <p className="mt-2 text-2xl font-semibold">320+</p>
                </div>
              </div>

              <div className="rounded-3xl border border-[var(--border-soft)] bg-[var(--page-bg)] p-5">
                <p className="text-sm text-[var(--text-soft)]">Why users love it</p>
                <ul className="mt-4 space-y-3 text-sm text-[var(--text-main)]">
                  <li>Reliable ratings collected in a clean, easy-to-scan layout.</li>
                  <li>Search-first design for finding stores without visual clutter.</li>
                  <li>Subtle, soft interface that keeps focus on useful decisions.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default HeroSection
