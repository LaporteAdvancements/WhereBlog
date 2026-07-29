import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import { THREADS, type Thread } from '../data/site'
import { fmtDateShort } from '../lib/format'

const EASE = [0.22, 1, 0.36, 1] as const

const fmtStamp = (time: string) =>
  new Date(time).toLocaleString('en-US', {
    month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
  })

const newId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `r-${Date.now()}-${Math.random().toString(36).slice(2)}`

export default function DiscoursePage() {
  const [threads, setThreads] = useState<Thread[]>(THREADS)
  const [drafts, setDrafts] = useState<Record<string, string>>({})
  const [open, setOpen] = useState<Record<string, boolean>>({})

  const post = (threadId: string) => {
    const text = (drafts[threadId] ?? '').trim()
    if (!text) return
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? { ...t, replies: [...t.replies, { id: newId(), handle: 'GUEST', time: new Date().toISOString(), text }] }
          : t,
      ),
    )
    setDrafts((d) => ({ ...d, [threadId]: '' }))
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <PageHeader label="DISCOURSE" title="Open threads" caption="Arguments in progress." />

      <p className="mb-14 font-mono text-[10px] uppercase leading-[2] tracking-[0.12em] text-dust/70 max-w-[46ch]">
        REPLIES ARE HELD IN THIS BROWSER ONLY AND CLEAR ON REFRESH. THIS IS A READING ROOM, NOT A SERVER.
      </p>

      {threads.map((thread) => {
        const isOpen = !!open[thread.id]
        const draft = drafts[thread.id] ?? ''
        return (
          <section key={thread.id} className="surface p-8 md:p-12 mb-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-dust">
              OPENED {fmtDateShort(thread.opened)}&nbsp;&nbsp;&nbsp;—&nbsp;&nbsp;&nbsp;{thread.replies.length} REPLIES
            </p>
            <h2 className="mt-5 font-display text-[26px] md:text-[34px] leading-[1.15] tracking-[-0.015em] text-mist">
              {thread.title}
            </h2>
            <p className="mt-4 font-body font-light text-[18px] leading-[1.7] text-mist/60 max-w-[56ch]">
              {thread.prompt}
            </p>

            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen((o) => ({ ...o, [thread.id]: !o[thread.id] }))}
              className="mt-8 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-dust link-soft"
            >
              {isOpen ? 'HIDE REPLIES' : 'SHOW REPLIES'}
              <ChevronDown
                size={16}
                className="transition-transform duration-[520ms] ease-soft"
                style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.52, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="pt-10 space-y-8">
                    {thread.replies.map((reply) => (
                      <motion.div
                        key={reply.id}
                        initial={{ opacity: 0, filter: 'blur(6px)' }}
                        animate={{ opacity: 1, filter: 'blur(0px)' }}
                        transition={{ duration: 0.6, ease: EASE }}
                      >
                        <p>
                          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-oxide">
                            {reply.handle}
                          </span>
                          <span className="ml-4 font-mono text-[9px] uppercase tracking-[0.12em] text-dust/60">
                            {fmtStamp(reply.time)}
                          </span>
                        </p>
                        <p className="mt-3 font-body text-[17px] leading-[1.75] text-mist/80">
                          {reply.text}
                        </p>
                      </motion.div>
                    ))}

                    <div className="mt-10">
                      <textarea
                        rows={3}
                        value={draft}
                        onChange={(e) => setDrafts((d) => ({ ...d, [thread.id]: e.target.value }))}
                        className="w-full bg-white/[0.03] rounded-[3px] px-5 py-4 font-body text-[17px] text-mist placeholder:text-dust/60 focus:bg-white/[0.06] focus:outline-none transition-colors duration-[520ms] ease-soft resize-none"
                        placeholder="Write a reply. Be specific."
                      />
                      <div className="mt-4 text-right">
                        <button
                          type="button"
                          disabled={!draft.trim()}
                          onClick={() => post(thread.id)}
                          className="font-mono text-[10px] uppercase tracking-[0.12em] text-oxide link-soft disabled:text-dust/30 disabled:cursor-not-allowed"
                        >
                          POST REPLY
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        )
      })}
    </motion.div>
  )
}
