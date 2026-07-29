import { Link } from 'react-router-dom'
import { NAV_ITEMS, SITE_TITLE } from '../data/site'

export default function Footer() {
  return (
    <footer className="relative z-10 mt-32">
      <div className="mx-auto max-w-shell px-6 md:px-10 py-16">
        <div
          className="h-px w-full"
          style={{ background: 'linear-gradient(to right, transparent, rgba(218,215,208,0.14), transparent)' }}
        />

        <div className="mt-16 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <Link to="/" className="font-display text-[19px] tracking-[-0.01em] text-mist link-soft">
            {SITE_TITLE}
          </Link>
          <nav className="flex flex-wrap gap-x-7 gap-y-3">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="font-mono text-[10px] uppercase tracking-[0.12em] text-dust link-soft"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col md:flex-row md:justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.12em] text-dust/50">
          <span>© 2026 {SITE_TITLE}</span>
          <span>NO ADVERTISING — NO TRACKING — NO SPONSORS</span>
        </div>
      </div>
    </footer>
  )
}
