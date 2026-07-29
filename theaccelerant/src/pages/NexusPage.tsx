import { motion } from 'framer-motion'
import PageHeader from '../components/PageHeader'
import { NEXUS_LINKS } from '../data/site'

const EASE = [0.22, 1, 0.36, 1] as const

export default function NexusPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <PageHeader label="ELSEWHERE" title="Elsewhere" caption="Every other place this work appears." />

      <div className="divide-y divide-white/[0.05]">
        {NEXUS_LINKS.map((link, i) => (
          <motion.div
            key={link.label}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ delay: i * 0.08, duration: 0.7, ease: EASE }}
          >
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-wrap md:flex-nowrap items-baseline gap-x-6 gap-y-2 py-8 transition-colors duration-[520ms] ease-soft"
            >
              <span className="font-display text-[24px] md:text-[30px] tracking-[-0.015em] text-mist transition-colors duration-[520ms] group-hover:text-white shrink-0">
                {link.label}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-dust">
                {link.handle}
              </span>
              <span className="ml-auto hidden md:block font-body font-light text-[16px] text-mist/45 max-w-[34ch] text-right">
                {link.note}
              </span>
              <span className="ml-auto md:ml-0 font-mono text-[12px] text-dust transition-transform duration-[520ms] ease-soft group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
              <span className="w-full md:hidden mt-2 font-body font-light text-[15px] text-mist/45 text-left">
                {link.note}
              </span>
            </a>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
