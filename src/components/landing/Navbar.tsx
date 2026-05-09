import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import type { AuthSuccessData } from '../../types/auth'
import SearchBar from './SearchBar'

type NavbarProps = {
  authState: AuthSuccessData | null
  onLogout: () => void
  onSearchQueryChange: (value: string) => void
  searchQuery: string
}

function Navbar ({ authState, onLogout, onSearchQueryChange, searchQuery }: NavbarProps) {
  const navigate = useNavigate()
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const profileMenuRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!isProfileOpen) {
      return
    }

    function handlePointerDown (event: MouseEvent) {
      if (!profileMenuRef.current?.contains(event.target as Node)) {
        setIsProfileOpen(false)
      }
    }

    function handleEscape (event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsProfileOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isProfileOpen])

  function handleLogout () {
    setIsProfileOpen(false)
    onLogout()
    navigate('/')
  }

  return (
    <header className="border-b border-[var(--border-soft)] bg-[var(--surface)]/90 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-3 py-4 sm:px-6">
        <Link
          className="text-xl font-semibold tracking-[0.18em] text-[var(--brand-strong)] uppercase"
          to="/"
        >
          StoreScope
        </Link>

        <div className="hidden flex-1 justify-center md:flex">
          <SearchBar
            className="max-w-md"
            onChange={onSearchQueryChange}
            value={searchQuery}
          />
        </div>

        <div className="ml-auto flex flex-1 items-center justify-end gap-3">
          {authState ? (
            <>
              <button
                className="inline-flex h-11 min-w-[7rem] items-center justify-center rounded-full border border-[var(--border-soft)] px-5 text-sm font-medium text-[var(--text-main)] transition hover:bg-[var(--surface-muted)]"
                onClick={handleLogout}
                type="button"
              >
                Logout
              </button>

              <div className="relative" ref={profileMenuRef}>
                <button
                  aria-expanded={isProfileOpen ? 'true' : 'false'}
                  aria-haspopup="menu"
                  className="inline-flex h-11 min-w-[14rem] items-center justify-between gap-3 rounded-full bg-[var(--brand)] px-4 text-sm font-medium text-white transition hover:bg-[var(--brand-strong)]"
                  onClick={() => setIsProfileOpen((current) => !current)}
                  type="button"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-xs font-semibold uppercase">
                      {authState.user.name.slice(0, 1)}
                    </span>
                    <span className="hidden max-w-[8.5rem] truncate text-left sm:block">{authState.user.name}</span>
                  </span>
                  <span aria-hidden="true" className="text-xs">
                    {isProfileOpen ? '^' : 'v'}
                  </span>
                </button>

                {isProfileOpen ? (
                  <div className="absolute right-0 top-[calc(100%+0.75rem)] z-10 w-56 rounded-3xl border border-[var(--border-soft)] bg-[var(--surface)] p-3 shadow-xl shadow-[var(--shadow-tint)]">
                    <div className="border-b border-[var(--border-soft)] px-3 pb-3">
                      <p className="text-sm font-medium text-[var(--text-main)]">{authState.user.name}</p>
                      <p className="mt-1 text-xs text-[var(--text-soft)]">{authState.user.role}</p>
                    </div>

                    <div className="mt-2 flex flex-col">
                      {authState.user.role === 'USER' ? (
                        <Link
                          className="rounded-2xl px-3 py-2 text-sm text-[var(--text-main)] transition hover:bg-[var(--surface-muted)]"
                          onClick={() => setIsProfileOpen(false)}
                          to="/ratings"
                        >
                          Rating
                        </Link>
                      ) : null}
                    </div>
                  </div>
                ) : null}
              </div>
            </>
          ) : (
            <>
              <Link
                className="rounded-full border border-[var(--border-soft)] px-5 py-2 text-sm font-medium text-[var(--text-main)] transition hover:bg-[var(--surface-muted)]"
                to="/login"
              >
                Log In
              </Link>
              <Link
                className="rounded-full bg-[var(--brand)] px-5 py-2 text-sm font-medium text-white transition hover:bg-[var(--brand-strong)]"
                to="/signup"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </nav>

      <div className="px-6 pb-4 md:hidden">
        <div className="mx-auto w-full max-w-7xl">
          <SearchBar onChange={onSearchQueryChange} value={searchQuery} />
        </div>
      </div>
    </header>
  )
}

export default Navbar
