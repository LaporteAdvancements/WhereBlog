import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader'
import PostRow from '../components/PostRow'
import { POSTS, TAGS, type Tag } from '../data/site'

const EASE = [0.22, 1, 0.36, 1] as const

type Filter = 'ALL' | Tag

export default function ArchivePage() {
  const [active, setActive] = useState<Filter>('ALL')

  const filtered = useMemo(
    () =>
      POSTS.filter((p) => active === 'ALL' || p.tag === active).sort((a, b) =>
        b.date.localeCompare(a.date),
      ),
    [active],
  )

  const filters: Filter[] = ['ALL', ...TAGS]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <PageHeader label="ARCHIVE" title="Writings" caption="Everything published, newest first." />

      <div className="flex flex-wrap gap-x-7 gap-y-3 mb-14">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setActive(f)}
            className={`relative font-mono text-[10px] uppercase tracking-[0.12em] transition-colors duration-[520ms] ease-soft ${
              active === f ? 'text-mist' : 'text-dust hover:text-mist'
            }`}
          >
            {f}
            {active === f && (
              <motion.span
                layoutId="filterdot"
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[3px] h-[3px] rounded-full bg-oxide"
                transition={{ duration: 0.52, ease: EASE }}
              />
            )}
          </button>
        ))}
      </div>

      <p className="mb-8 font-mono text-[10px] uppercase tracking-[0.12em] text-dust/70">
        {filtered.length} ENTRIES
      </p>

      {filtered.length === 0 ? (
        <div className="surface p-14 text-center">
          <p className="font-body font-light text-[19px] text-mist/60">
            Nothing filed under this tag yet.
          </p>
          <button
            type="button"
            onClick={() => setActive('ALL')}
            className="mt-6 font-mono text-[10px] uppercase tracking-[0.12em] text-oxide link-soft"
          >
            SHOW ALL ENTRIES
          </button>
        </div>
      ) : (
        <div className="divide-y divide-white/[0.05]">
          <AnimatePresence mode="popLayout">
            {filtered.map((post) => (
              <PostRow key={post.slug} post={post} layout />
            ))}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  )
}
