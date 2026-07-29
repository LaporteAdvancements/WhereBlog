import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { NAV_ITEMS, SITE_TITLE } from '../data/site'

const EASE = [0.22, 1, 0.36, 1] as const

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <header className="sticky top-0 z-50 h-20 bg-ink/70 backdrop-blur-xl">
      <div className="mx-auto max-w-shell px-6 md:px-10 h-full flex items-center justify-between">
        <Link
          to="/"
          className="font-display text-[20px] md:text-[23px] tracking-[-0.01em] text-mist link-soft"
        >
          {SITE_TITLE}
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className="relative font-mono text-[10px] uppercase tracking-[0.12em] text-dust link-soft"
            >
              {({ isActive }) => (
                <>
                  <span className={isActive ? 'text-mist' : undefined}>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navdot"
                      className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[3px] h-[3px] rounded-full bg-oxide"
                      transition={{ duration: 0.52, ease: EASE }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="md:hidden w-11 h-11 flex items-center justify-center text-mist"
        >
          <ChevronDown
            size={16}
            className="transition-transform duration-[520ms] ease-soft"
            style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
          />
        </button>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-b from-ink/60 to-transparent pointer-events-none" />

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.52, ease: EASE }}
            className="md:hidden absolute inset-x-0 top-full overflow-hidden bg-stone/95 backdrop-blur-xl"
          >
            <div className="flex flex-col px-6 py-3">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className="py-4 font-mono text-[11px] uppercase tracking-[0.12em] text-dust link-soft"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
