import { Navigate } from 'react-router-dom'
import { getDashboardPath } from '../types/auth'
import HeroSection from '../components/landing/HeroSection'
import type { AuthSuccessData } from '../types/auth'

type HomePageProps = {
  authState: AuthSuccessData | null
}

function HomePage ({ authState }: HomePageProps) {
  if (authState) {
    return <Navigate replace to={getDashboardPath(authState.user.role)} />
  }

  return (
    <>
      <HeroSection />
    </>
  )
}

export default HomePage
