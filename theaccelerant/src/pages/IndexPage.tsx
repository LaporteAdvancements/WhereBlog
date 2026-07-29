import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import BroadcastCard from '../components/BroadcastCard'
import Monolith from '../components/Monolith'
import PostRow from '../components/PostRow'
import { BROADCASTS, POSTS, SITE_TAGLINE, SITE_TITLE } from '../data/site'
import { fmtDateShort } from '../lib/format'

const EASE = [0.22, 1, 0.36, 1] as const

const byDateDesc = (a: { date: string }, b: { date: string }) => b.date.localeCompare(a.date)

export default function IndexPage() {
  const { scrollY } = useScroll()
  const monolithY = useTransform(scrollY, [0, 600], [0, -90])

  const featured = POSTS.find((p) => p.featured) ?? [...POSTS].sort(byDateDesc)[0]
  const recent = POSTS.filter((p) => !p.featured).sort(byDateDesc).slice(0, 4)
  const broadcasts = [...BROADCASTS].sort(byDateDesc).slice(0, 2)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      {/* ---- Hero: the Monolith ---- */}
      <section className="relative flex flex-col items-center justify-center min-h-[70vh] md:min-h-[76vh] mb-32">
        {/* Centering lives on a plain div — a motion `y` would overwrite the
            utility transform that centers it. */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[440px] pointer-events-none"
        >
          <motion.div style={{ y: monolithY }}>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 0.9, y: 0 }}
              transition={{ duration: 1.8, ease: EASE }}
            >
              <Monolith />
            </motion.div>
          </motion.div>
        </div>

        <h1 className="relative z-10 font-display text-[46px] md:text-[86px] leading-[1.02] tracking-[-0.025em] text-mist text-center">
          {SITE_TITLE.split(' ').map((word, i) => (
            <motion.span
              key={`${word}-${i}`}
              className="inline-block"
              initial={{ opacity: 0, y: 22, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.5 + i * 0.13, duration: 1.0, ease: EASE }}
            >
              {word}
              {i < SITE_TITLE.split(' ').length - 1 && ' '}
            </motion.span>
          ))}
        </h1>

        <motion.p
          className="relative z-10 mt-8 font-body font-light text-[17px] md:text-[20px] text-dust text-center max-w-[38ch]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1.2, ease: EASE }}
        >
          {SITE_TAGLINE}
        </motion.p>
      </section>

      {/* ---- Featured entry ---- */}
      <motion.section
        className="surface surface-hover p-8 md:p-14 mb-28"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <Link to={`/writings/${featured.slug}`} className="group block">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-oxide">LATEST</p>
          <h2 className="mt-6 font-display text-[32px] md:text-[52px] leading-[1.08] tracking-[-0.02em] text-mist link-soft group-hover:text-white">
            {featured.title}
          </h2>
          <p className="mt-5 font-body font-light text-[18px] md:text-[21px] leading-[1.6] text-mist/60 max-w-[54ch]">
            {featured.subtitle}
          </p>
          <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.12em] text-dust">
            {fmtDateShort(featured.date)}&nbsp;&nbsp;&nbsp;—&nbsp;&nbsp;&nbsp;{featured.readMinutes} MIN&nbsp;&nbsp;&nbsp;—&nbsp;&nbsp;&nbsp;{featured.tag}
          </p>
        </Link>
      </motion.section>

      {/* ---- Recent ---- */}
      <section>
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-dust mb-10">RECENT</p>
        <div className="divide-y divide-white/[0.05]">
          {recent.map((post) => (
            <PostRow key={post.slug} post={post} />
          ))}
        </div>
        <Link
          to="/writings"
          className="group inline-block mt-14 font-mono text-[10px] uppercase tracking-[0.12em] text-dust link-soft"
        >
          ALL ENTRIES{' '}
          <span className="inline-block transition-transform duration-[520ms] ease-soft group-hover:translate-x-[3px] group-hover:-translate-y-[3px]">
            ↗
          </span>
        </Link>
      </section>

      {/* ---- Broadcast strip ---- */}
      <section className="mt-32">
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-dust mb-10">BROADCAST</p>
        <div className="grid gap-6 md:grid-cols-2">
          {broadcasts.map((item) => (
            <BroadcastCard key={item.id} item={item} />
          ))}
        </div>
        <Link
          to="/broadcast"
          className="group inline-block mt-14 font-mono text-[10px] uppercase tracking-[0.12em] text-dust link-soft"
        >
          ALL TRANSMISSIONS{' '}
          <span className="inline-block transition-transform duration-[520ms] ease-soft group-hover:translate-x-[3px] group-hover:-translate-y-[3px]">
            ↗
          </span>
        </Link>
      </section>
    </motion.div>
  )
}
