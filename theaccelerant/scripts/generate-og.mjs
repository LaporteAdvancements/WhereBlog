/**
 * Renders scripts/og.html to public/og.png at 1200×630 — the project's only bitmap.
 * Run it again only if SITE_TITLE, SITE_TAGLINE or the hero composition changes.
 *
 *   npx playwright@latest install chromium   # once, if you have no local Chromium
 *   node scripts/generate-og.mjs
 */
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const here = path.dirname(fileURLToPath(import.meta.url))
const source = path.join(here, 'og.html')
const target = path.join(here, '..', 'public', 'og.png')

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
await page.goto('file://' + source)
await page.evaluate(() => document.fonts.ready)
await page.waitForTimeout(400) // let the blurred masses settle
await page.screenshot({ path: target })
await browser.close()

console.log('wrote', path.relative(process.cwd(), target))
