import { motion } from 'framer-motion'
import { forwardRef } from 'react'
import { Link } from 'react-router-dom'
import type { Post } from '../data/site'
import { fmtDateShort } from '../lib/format'

type Props = { post: Post; layout?: boolean }

/**
 * Hover is color only — no shift, no underline, no arrow. Restraint is the point.
 * forwardRef so the row can sit directly inside <AnimatePresence mode="popLayout">.
 */
const PostRow = forwardRef<HTMLDivElement, Props>(function PostRow({ post, layout = false }, ref) {
  const row = (
    <Link
      to={`/writings/${post.slug}`}
      className="group block py-9 transition-colors duration-[520ms] ease-soft"
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-dust">
        {fmtDateShort(post.date)}&nbsp;&nbsp;&nbsp;—&nbsp;&nbsp;&nbsp;{post.tag}
      </p>
      <h3 className="mt-4 font-display text-[26px] md:text-[36px] leading-[1.15] tracking-[-0.02em] text-mist transition-colors duration-[520ms] group-hover:text-white">
        {post.title}
      </h3>
      <p className="mt-3 font-body font-light text-[17px] leading-[1.6] text-mist/50 max-w-[58ch]">
        {post.subtitle}
      </p>
    </Link>
  )

  if (!layout) return row

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      {row}
    </motion.div>
  )
})

export default PostRow
