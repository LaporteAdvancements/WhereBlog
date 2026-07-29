import { POSTS, SITE_TAGLINE, SITE_TITLE, type Post } from '../data/site'

/** Swap this when the site gets a real domain. */
export const SITE_URL = 'https://REPLACE_ME.example.com'

const esc = (s: string) =>
  s.replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const rfc822 = (iso: string) => new Date(iso + 'T00:00:00Z').toUTCString()

/**
 * Static RSS 2.0 feed, generated from POSTS at build time (and served from
 * memory in dev) by the plugin in vite.config.ts. Nothing to keep in sync by hand.
 */
export function buildRss(posts: Post[] = POSTS, siteUrl: string = SITE_URL): string {
  const base = siteUrl.replace(/\/$/, '')
  const ordered = [...posts].sort((a, b) => b.date.localeCompare(a.date))
  const items = ordered.map((p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${base}/writings/${p.slug}</link>
      <guid isPermaLink="true">${base}/writings/${p.slug}</guid>
      <pubDate>${rfc822(p.date)}</pubDate>
      <category>${esc(p.tag)}</category>
      <description>${esc(p.subtitle)}</description>
    </item>`).join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(SITE_TITLE)}</title>
    <link>${base}/</link>
    <description>${esc(SITE_TAGLINE)}</description>
    <language>en-us</language>
    <atom:link href="${base}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`
}
