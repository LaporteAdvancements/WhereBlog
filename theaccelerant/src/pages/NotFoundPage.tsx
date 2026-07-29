import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const EASE = [0.22, 1, 0.36, 1] as const

export default function NotFoundPage() {
  return (
    <motion.div
      className="min-h-[56vh] flex flex-col items-center justify-center text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <h1 className="font-display text-[40px] md:text-[64px] tracking-[-0.02em] text-mist">
        Nothing at this address.
      </h1>
      <p className="mt-6 font-body font-light text-[18px] text-dust">
        The page you asked for was never filed, or has been withdrawn.
      </p>
      <Link
        to="/"
        className="mt-12 font-mono text-[10px] uppercase tracking-[0.12em] text-oxide link-soft"
      >
        RETURN TO INDEX
      </Link>
    </motion.div>
  )
}
