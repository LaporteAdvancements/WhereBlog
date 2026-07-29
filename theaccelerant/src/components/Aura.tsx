import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { AURA_BY_PATH, AURA_FALLBACK } from '../data/site'
import useMediaQuery from '../lib/useMediaQuery'

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * The page is lit, not decorated. Two enormous blurred masses sit behind
 * everything and change color per route, so navigating reads as a light
 * source moving in a room.
 */
export default function Aura() {
  const { pathname } = useLocation()
  const isMobile = useMediaQuery('(max-width: 767px)')
  const [colorA, colorB] = AURA_BY_PATH[pathname] ?? AURA_FALLBACK

  const massA = `radial-gradient(circle at 50% 50%, ${colorA}, transparent 68%)`
  const massB = `radial-gradient(circle at 50% 50%, ${colorB}, transparent 66%)`

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <motion.div
        className="absolute drift-a"
        style={{
          top: '-22vh',
          left: '-14vw',
          width: isMobile ? '130vw' : '78vw',
          height: isMobile ? '130vw' : '78vw',
          borderRadius: '50%',
          filter: isMobile ? 'blur(66px)' : 'blur(110px)',
          willChange: 'transform',
        }}
        initial={{ background: massA }}
        animate={{ background: massA }}
        transition={{ duration: 1.6, ease: EASE }}
      />
      <motion.div
        className="absolute drift-b"
        style={{
          bottom: '-30vh',
          right: '-18vw',
          width: isMobile ? '130vw' : '88vw',
          height: isMobile ? '130vw' : '88vw',
          borderRadius: '50%',
          filter: isMobile ? 'blur(84px)' : 'blur(140px)',
          willChange: 'transform',
        }}
        initial={{ background: massB }}
        animate={{ background: massB }}
        transition={{ duration: 1.6, ease: EASE }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-[45vh]"
        style={{ background: 'linear-gradient(to top, #0B0B0E 12%, transparent 100%)' }}
      />
    </div>
  )
}
