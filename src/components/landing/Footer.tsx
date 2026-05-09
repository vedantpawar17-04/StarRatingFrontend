function Footer () {
  return (
    <footer className="border-t border-[var(--border-soft)] bg-[var(--surface)]">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-6 py-6 text-sm text-[var(--text-soft)] sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; 2026 StoreScope. Trusted store insights for better choices.</p>
        <div className="flex gap-5">
          <a className="transition hover:text-[var(--brand-strong)]" href="/">
            Privacy
          </a>
          <a className="transition hover:text-[var(--brand-strong)]" href="/">
            Terms
          </a>
          <a className="transition hover:text-[var(--brand-strong)]" href="/">
            Contact
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
