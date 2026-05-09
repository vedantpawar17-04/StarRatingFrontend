import type { ReactNode } from 'react'

type AuthCardProps = {
  children: ReactNode
}

function AuthCard ({ children }: AuthCardProps) {
  return (
    <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-[var(--surface)] shadow-[0_32px_80px_rgba(43,76,120,0.16)]">
      <div className="px-8 py-8 sm:px-10 sm:py-10">
        {children}
      </div>
    </div>
  )
}

export default AuthCard
