# The Accelerant

A dark, deliberately low-fidelity personal site: essays, video, and open threads.
Large soft masses, edges that dissolve, no iconography, no photographs.

React 18 · TypeScript · Vite · Tailwind 3.4 · framer-motion 11 · react-router 6

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + production build into dist/
npm run preview
```

## Where the content lives

Everything editable is in `src/data/site.ts` — title, tagline, nav, tags, posts,
broadcasts, threads, and outbound links. Post bodies are markdown strings rendered
through `react-markdown`; four of the five are lorem ipsum placeholders.

Search for `REPLACE_ME` before shipping. It marks every value that still needs a
real one: the beehiiv, YouTube, X and GitHub handles, the contact address, and the
site URL in `src/lib/rss.ts`.

## Generated assets

- **`/rss.xml`** is built from `POSTS` by the plugin in `vite.config.ts` — emitted
  at build time, served from memory in dev. Nothing to maintain by hand. Set
  `SITE_URL` in `src/lib/rss.ts` once the domain exists.
- **`public/og.png`** is the only bitmap in the project. Regenerate with
  `node scripts/generate-og.mjs` if the title or hero changes.
- **`public/favicon.svg`** is the monolith path, unblurred.

## Notes

- No light mode, by design.
- Ambient motion runs 40–120s per cycle; anything a person triggers runs 520ms on
  `cubic-bezier(0.22, 1, 0.36, 1)`. `prefers-reduced-motion` shortens all of it and
  skips the boot sequence.
- Discourse replies are React state only — they clear on refresh. There is no server.
