import { motion } from 'framer-motion'
import BroadcastCard from '../components/BroadcastCard'
import PageHeader from '../components/PageHeader'
import { BROADCASTS } from '../data/site'

const EASE = [0.22, 1, 0.36, 1] as const

export default function BroadcastPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <PageHeader
        label="BROADCAST"
        title="Transmissions"
        caption="Long-form video. Roughly monthly, no schedule promised."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {BROADCASTS.map((item) => (
          <BroadcastCard key={item.id} item={item} />
        ))}
      </div>

      <div className="surface p-12 mt-20 text-center">
        <p className="font-body font-light text-[19px] text-mist/65 max-w-[42ch] mx-auto">
          New transmissions post to the channel first.
        </p>
        <a
          href="https://youtube.com/@REPLACE_ME"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-block mt-7 font-mono text-[10px] uppercase tracking-[0.12em] text-oxide link-soft"
        >
          SUBSCRIBE{' '}
          <span className="inline-block transition-transform duration-[520ms] ease-soft group-hover:translate-x-[3px] group-hover:-translate-y-[3px]">
            ↗
          </span>
        </a>
      </div>
    </motion.div>
  )
}
