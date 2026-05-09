type SearchBarProps = {
  className?: string
  onChange: (value: string) => void
  value: string
}

function SearchBar ({ className = '', onChange, value }: SearchBarProps) {
  const hasValue = value.trim().length > 0

  return (
    <label
      className={`flex w-full items-center gap-3 rounded-full border border-[var(--border-soft)] bg-[var(--surface-muted)] px-4 py-3 shadow-sm ${className}`.trim()}
    >
      <svg
        aria-hidden="true"
        className="h-5 w-5 text-[var(--text-soft)]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <path d="M21 21l-4.35-4.35" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="11" cy="11" r="6" />
      </svg>
      <input
        className="w-full bg-transparent text-sm text-[var(--text-main)] outline-none placeholder:text-[var(--text-soft)]"
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search stores, brands, or categories"
        type="search"
        value={value}
      />
      <button
        aria-label="Clear search"
        className={`flex h-8 w-8 items-center justify-center rounded-full text-lg font-semibold transition ${
          hasValue
            ? 'text-[var(--brand-strong)] hover:bg-white/70'
            : 'cursor-not-allowed text-[var(--text-soft)]/45'
        }`}
        disabled={!hasValue}
        onClick={() => onChange('')}
        type="button"
      >
        ×
      </button>
    </label>
  )
}

export default SearchBar
