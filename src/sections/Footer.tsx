const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Stay', href: '#stay' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-stone-200/60 bg-stone-900">
      <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
        {/* Top row: branding + nav */}
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start sm:justify-between">
          {/* Villa info */}
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-semibold tracking-tight text-white">
              Elephant Hill Villa Cottage
            </h3>
            <p className="mt-1.5 flex items-center justify-center gap-1.5 text-sm text-stone-400 sm:justify-start">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-3.5 w-3.5"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z"
                  clipRule="evenodd"
                />
              </svg>
              Nandi Hills, Karnataka
            </p>
            <a
              href="tel:+918884671582"
              className="mt-1 inline-block text-sm text-stone-400 transition-colors hover:text-white"
            >
              +91 88846 71582
            </a>
          </div>

          {/* Navigation links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 sm:justify-end">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-stone-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-stone-800" />

        {/* Bottom row */}
        <p className="text-center text-xs text-stone-500">
          © {currentYear} Elephant Hill Villa Cottage. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
