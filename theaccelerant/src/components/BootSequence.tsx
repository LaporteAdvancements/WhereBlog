import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { POSTS } from '../data/site'

const EASE = [0.22, 1, 0.36, 1] as const
const FLAG = 'accel_booted'

const LINES = [
  'INITIALIZING',
  `ARCHIVE — ${POSTS.length} ENTRIES`,
  'NO TRACKERS PRESENT',
  'LIGHT SOURCE ALIGNED',
  'READY',
]

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export default function BootSequence() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    if (sessionStorage.getItem(FLAG) === '1') return false
    if (prefersReducedMotion()) {
      sessionStorage.setItem(FLAG, '1')
      return false
    }
    return true
  })

  useEffect(() => {
    if (!visible) return
    const done = window.setTimeout(() => {
      sessionStorage.setItem(FLAG, '1')
      setVisible(false)
    }, (LINES.length - 1) * 400 + 600 + 700)
    return () => window.clearTimeout(done)
  }, [visible])

  useEffect(() => {
    if (!visible) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="boot"
          className="fixed inset-0 z-[70] bg-ink flex items-center justify-center"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <div className="w-[280px] md:w-[400px] font-mono text-[11px] uppercase tracking-[0.12em] text-dust leading-[2.4]">
            {LINES.map((line, i) => {
              const last = i === LINES.length - 1
              return (
                <motion.div
                  key={line}
                  initial={{ opacity: 0, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, filter: 'blur(0px)' }}
                  transition={{ delay: i * 0.4, duration: 0.6, ease: EASE }}
                  className={last ? 'flex items-center text-mist' : undefined}
                >
                  {line}
                  {last && (
                    <motion.span
                      className="ml-3 inline-block w-[6px] h-[12px] bg-oxide"
                      animate={{ opacity: [1, 1, 0, 0] }}
                      transition={{ duration: 1.1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
                    />
                  )}
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
