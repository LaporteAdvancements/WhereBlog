import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { POSTS, SITE_TITLE } from '../data/site'
import { fmtDate } from '../lib/format'
import NotFoundPage from './NotFoundPage'

const EASE = [0.22, 1, 0.36, 1] as const

export default function PostPage() {
  const { slug } = useParams()

  const ordered = useMemo(() => [...POSTS].sort((a, b) => b.date.localeCompare(a.date)), [])
  const idx = ordered.findIndex((p) => p.slug === slug)
  const post = idx === -1 ? null : ordered[idx]

  const [pct, setPct] = useState(0)
  const [scrollable, setScrollable] = useState(false)

  useEffect(() => {
    if (!post) return
    const onScroll = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight
      setScrollable(range > 0)
      setPct(range <= 0 ? 0 : Math.min(100, Math.max(0, (window.scrollY / range) * 100)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [post])

  useEffect(() => {
    if (!post) return
    const previousTitle = document.title
    document.title = `${post.title} — ${SITE_TITLE}`
    return () => { document.title = previousTitle }
  }, [post])

  if (!post) return <NotFoundPage />

  const prev = ordered[idx + 1] ?? null // older
  const next = ordered[idx - 1] ?? null // newer

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <div
        className={`fixed top-20 left-0 h-px z-40 bg-oxide ${scrollable ? '' : 'opacity-0'}`}
        style={{
          width: `${pct}%`,
          boxShadow: '0 0 12px 1px rgba(142,59,39,0.7)',
          transition: 'width 120ms linear',
        }}
      />

      {/* One reading column: header, body and neighbors share it, so the body's
          `mx-auto` centers inside the column rather than against the wider shell. */}
      <div className="max-w-read mx-auto">
        <Link
          to="/writings"
          className="mb-14 inline-block font-mono text-[10px] uppercase tracking-[0.12em] text-dust link-soft"
        >
          ← ARCHIVE
        </Link>

        <motion.header
          initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.0, ease: EASE }}
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-oxide">{post.tag}</p>
          <h1 className="mt-6 font-display text-[38px] md:text-[62px] leading-[1.05] tracking-[-0.025em] text-mist">
            {post.title}
          </h1>
          <p className="mt-6 font-display italic text-[21px] md:text-[26px] leading-[1.45] text-mist/55">
            {post.subtitle}
          </p>
          <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.12em] text-dust">
            {fmtDate(post.date)}&nbsp;&nbsp;&nbsp;—&nbsp;&nbsp;&nbsp;{post.readMinutes} MIN
          </p>
        </motion.header>

        <div
          className="my-16 h-24"
          style={{
            background:
              'radial-gradient(ellipse 30% 50% at 50% 50%, rgba(218,215,208,0.09), transparent 70%)',
          }}
        />

        <div className="prose-a">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.body}</ReactMarkdown>
        </div>

        <div className="mt-24 flex justify-center">
          <span className="w-[5px] h-[5px] rounded-full bg-brass/45" />
        </div>

        <div className="mt-24 grid gap-5 md:grid-cols-2">
          {prev ? (
            <Link to={`/writings/${prev.slug}`} className="surface surface-hover p-7 block">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-dust">← PREVIOUS</p>
              <p className="mt-3 font-display text-[19px] leading-[1.3] text-mist">{prev.title}</p>
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link to={`/writings/${next.slug}`} className="surface surface-hover p-7 block">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-dust text-right">
                NEXT →
              </p>
              <p className="mt-3 font-display text-[19px] leading-[1.3] text-mist text-right">
                {next.title}
              </p>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </motion.div>
  )
}
