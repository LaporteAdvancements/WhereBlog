import { motion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1] as const

type Props = { label: string; title: string; caption: string }

export default function PageHeader({ label, title, caption }: Props) {
  return (
    <div className="mb-20">
      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-oxide">{label}</p>
      <motion.h1
        className="mt-6 font-display text-[42px] md:text-[68px] leading-[1.04] tracking-[-0.025em] text-mist"
        initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 1.1, ease: EASE }}
      >
        {title}
      </motion.h1>
      <motion.p
        className="mt-6 font-body font-light text-[18px] text-dust max-w-[44ch]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.9, ease: EASE }}
      >
        {caption}
      </motion.p>
    </div>
  )
}
