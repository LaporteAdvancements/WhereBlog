import { motion } from 'framer-motion'
import PageHeader from '../components/PageHeader'
import { POSTS } from '../data/site'

const EASE = [0.22, 1, 0.36, 1] as const

export default function DossierPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <PageHeader label="ABOUT" title="About" caption="Who is writing, and why." />

      <div className="max-w-read">
        <div className="prose-a">
          <p>
            This site collects essays, video, and open argument about the acceleration of technology
            and culture — and about the institutions still pretending it isn't happening.
          </p>
          <p>
            There is no editorial calendar. Entries appear when the thinking is finished, which is
            rarely when it would be convenient.
          </p>
          <p>
            Everything here is written by one person. Nothing is sponsored, nothing is tracked, and
            nothing is optimized for a feed.
          </p>
          <p>Correspondence is open. Disagreement is preferred to agreement.</p>
        </div>

        <div className="mt-16 font-mono text-[10px] uppercase leading-[2.2] tracking-[0.12em] text-dust">
          <p>STATUS — ACTIVE</p>
          <p>ENTRIES — {POSTS.length}</p>
          <p>FOUNDED — 2026</p>
        </div>
      </div>
    </motion.div>
  )
}
