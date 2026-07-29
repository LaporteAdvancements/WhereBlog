import { motion } from 'framer-motion'
import type { Broadcast } from '../data/site'
import { fmtDateShort } from '../lib/format'

/** No poster image. Video presence is implied by proportion and a soft field. */
export default function BroadcastCard({ item }: { item: Broadcast }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="surface surface-hover group block overflow-hidden"
      >
        <div
          className="relative aspect-[16/10] overflow-hidden"
          style={{
            background:
              'radial-gradient(ellipse 70% 90% at 30% 20%, rgba(142,59,39,0.22), transparent 60%), linear-gradient(160deg, #22222B 0%, #15151B 60%, #0B0B0E 100%)',
          }}
        >
          <div
            className="absolute inset-0 opacity-0 transition-opacity duration-[900ms] ease-soft group-hover:opacity-100"
            style={{
              background:
                'radial-gradient(ellipse 70% 90% at 30% 20%, rgba(142,59,39,0.34), transparent 60%)',
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center border border-[rgba(218,215,208,0.18)] group-hover:border-[rgba(218,215,208,0.4)] transition-[transform,border-color] duration-[720ms] ease-soft group-hover:scale-[1.08]">
              <div className="w-0 h-0 border-y-[7px] border-y-transparent border-l-[12px] border-l-mist/70 ml-1" />
            </div>
          </div>
          <span className="absolute bottom-4 right-5 font-mono text-[10px] tracking-[0.12em] text-mist/60">
            {item.durationLabel}
          </span>
        </div>

        <div className="p-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-dust">
            {fmtDateShort(item.date)}
          </p>
          <h3 className="mt-4 font-display text-[22px] md:text-[26px] leading-[1.2] tracking-[-0.015em] text-mist">
            {item.title}
          </h3>
          <p className="mt-3 font-body font-light text-[16px] leading-[1.65] text-mist/50">
            {item.blurb}
          </p>
        </div>
      </a>
    </motion.div>
  )
}
