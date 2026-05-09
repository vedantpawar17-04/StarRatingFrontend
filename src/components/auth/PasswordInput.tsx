import { useId, useState } from 'react'
import type { ComponentPropsWithoutRef } from 'react'

type PasswordInputProps = Omit<ComponentPropsWithoutRef<'input'>, 'type'> & {
  inputClassName?: string
  variant?: 'auth' | 'default'
}

function LockIcon () {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17 9h-1V7a4 4 0 1 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Zm-6 0V7a2 2 0 1 1 4 0v2Z" />
    </svg>
  )
}

function PasswordInput ({
  className,
  disabled,
  id,
  inputClassName = '',
  variant = 'default',
  ...inputProps
}: PasswordInputProps) {
  const generatedId = useId()
  const [isVisible, setIsVisible] = useState(false)
  const inputId = id ?? generatedId

  const isAuthVariant = variant === 'auth'
  const wrapperClassName = isAuthVariant ? `flex ${className ?? ''}`.trim() : `relative ${className ?? ''}`.trim()
  const fieldClassName = isAuthVariant
    ? 'h-13 w-full rounded-r-2xl border border-[var(--border-soft)] bg-white px-4 pr-16 text-[var(--text-main)] outline-none transition placeholder:text-slate-400 focus:border-[#2d7ff9]'
    : 'w-full rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-muted)] px-4 py-3 pr-16 outline-none transition focus:border-[var(--brand)]'

  return (
    <div className={wrapperClassName}>
      {isAuthVariant ? (
        <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-l-2xl border border-r-0 border-[var(--border-soft)] bg-white text-[#27466f]">
          <LockIcon />
        </span>
      ) : null}

      <div className="relative w-full">
        <input
          {...inputProps}
          className={`${fieldClassName} ${inputClassName}`.trim()}
          disabled={disabled}
          id={inputId}
          type={isVisible ? 'text' : 'password'}
        />

        <button
          aria-controls={inputId}
          aria-label={isVisible ? 'Hide password' : 'Show password'}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-[#1c3e67] transition hover:text-[#2d7ff9] disabled:cursor-not-allowed disabled:text-[var(--text-soft)]"
          disabled={disabled}
          onClick={() => setIsVisible((current) => !current)}
          type="button"
        >
          {isVisible ? 'Hide' : 'Show'}
        </button>
      </div>
    </div>
  )
}

export default PasswordInput
