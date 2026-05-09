import { useEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Footer from './components/landing/Footer'
import Navbar from './components/landing/Navbar'
import AdminCreatePage from './pages/AdminCreatePage'
import AuthPage from './pages/AuthPage'
import CreateStorePage from './pages/CreateStorePage'
import DashboardPage from './pages/DashboardPage'
import HomePage from './pages/HomePage'
import RatingsPage from './pages/RatingsPage'
import StoreDetailPage from './pages/StoreDetailPage'
import type { AuthSuccessData } from './types/auth'

const IDLE_TIMEOUT_MS = 10 * 60 * 1000
const AUTH_STORAGE_KEY = 'storescope-auth'

function readStoredAuthState () {
  if (typeof window === 'undefined') {
    return null
  }

  const storedValue = window.localStorage.getItem(AUTH_STORAGE_KEY)

  if (!storedValue) {
    return null
  }

  try {
    return JSON.parse(storedValue) as AuthSuccessData
  } catch {
    window.localStorage.removeItem(AUTH_STORAGE_KEY)
    return null
  }
}

function App () {
  const [authState, setAuthState] = useState<AuthSuccessData | null>(() => readStoredAuthState())
  const [storeSearchQuery, setStoreSearchQuery] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const idleTimeoutRef = useRef<number | null>(null)

  function handleAuthSuccess (data: AuthSuccessData) {
    setAuthState(data)
  }

  function handleLogout () {
    setAuthState(null)
    setStoreSearchQuery('')
  }

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    if (authState) {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authState))
      return
    }

    window.localStorage.removeItem(AUTH_STORAGE_KEY)
  }, [authState])

  useEffect(() => {
    if (!authState) {
      if (idleTimeoutRef.current !== null) {
        window.clearTimeout(idleTimeoutRef.current)
      }
      return
    }

    const resetIdleTimer = () => {
      if (idleTimeoutRef.current !== null) {
        window.clearTimeout(idleTimeoutRef.current)
      }

      idleTimeoutRef.current = window.setTimeout(() => {
        setAuthState(null)
        setStoreSearchQuery('')

        if (location.pathname !== '/') {
          navigate('/', { replace: true })
        }
      }, IDLE_TIMEOUT_MS)
    }

    const activityEvents: Array<keyof WindowEventMap> = [
      'mousemove',
      'mousedown',
      'keydown',
      'scroll',
      'touchstart',
    ]

    resetIdleTimer()

    activityEvents.forEach((eventName) => {
      window.addEventListener(eventName, resetIdleTimer)
    })

    return () => {
      activityEvents.forEach((eventName) => {
        window.removeEventListener(eventName, resetIdleTimer)
      })

      if (idleTimeoutRef.current !== null) {
        window.clearTimeout(idleTimeoutRef.current)
      }
    }
  }, [authState, location.pathname, navigate])

  return (
    <div className="flex min-h-screen flex-col bg-[var(--page-bg)] text-[var(--text-main)]">
      <Navbar
        authState={authState}
        onLogout={handleLogout}
        onSearchQueryChange={setStoreSearchQuery}
        searchQuery={storeSearchQuery}
      />
      <main className="flex-1">
        <Routes>
          <Route element={<HomePage authState={authState} />} path="/" />
          <Route element={<AuthPage mode="login" onSuccess={handleAuthSuccess} />} path="/login" />
          <Route element={<AuthPage mode="signup" onSuccess={handleAuthSuccess} />} path="/signup" />
          <Route element={<AdminCreatePage onSuccess={handleAuthSuccess} />} path="/admin/create" />
          <Route element={<CreateStorePage authState={authState} />} path="/stores/create" />
          <Route element={<StoreDetailPage authState={authState} />} path="/stores/:storeId" />
          <Route element={<RatingsPage authState={authState} />} path="/ratings" />
          <Route
            element={<DashboardPage authState={authState} role="USER" searchQuery={storeSearchQuery} />}
            path="/dashboard/user"
          />
          <Route
            element={<DashboardPage authState={authState} role="STORE_OWNER" searchQuery={storeSearchQuery} />}
            path="/dashboard/store-owner"
          />
          <Route
            element={<DashboardPage authState={authState} role="ADMIN" searchQuery={storeSearchQuery} />}
            path="/dashboard/admin"
          />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
