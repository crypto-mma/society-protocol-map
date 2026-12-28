import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { CLAIM_RULES, SAFETY_RULES, violations } from './hygiene-rules.mjs'

process.chdir(fileURLToPath(new URL('..', import.meta.url)))
assert(existsSync('dist/index.html'), 'dist/ is missing. Run npm run build first.')
mkdirSync('exports/captures', { recursive: true })
mkdirSync('exports/cards', { recursive: true })

const VIEWPORTS = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
}
const MEMBERS = ['maya', 'sam', 'lee']
const errors = []

const server = spawn(process.execPath, ['scripts/serve-dist.mjs'], { stdio: ['ignore', 'pipe', 'inherit'] })
console.log(`Server started, PID ${server.pid}`)

let browser
try {
  const url = await new Promise((resolve, reject) => {
    server.stdout.once('data', (line) => resolve(String(line).trim()))
    server.once('exit', (code) => reject(new Error(`Server stopped early with code ${code}`)))
  })
  browser = await chromium.launch()
  // Each run has its own browser context, so they can go at the same time.
  await Promise.all([
    ...Object.entries(VIEWPORTS).map(([name, viewport]) => captureApp(url, name, viewport)),
    captureCards(url),
  ])
  assert.deepEqual(errors, [], 'console, page, or network errors')
  console.log('0 console errors, 0 page errors, 0 failed requests')
} finally {
  await browser?.close()
  process.kill(server.pid)
  console.log(`Server stopped, PID ${server.pid}`)
}

async function openPage(options, where) {
  const context = await browser.newContext(options)
  const page = await context.newPage()
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && errors.push(`${where}: ${m.text()}`))
  page.on('pageerror', (e) => errors.push(`${where}: ${e.message}`))
  page.on('response', (r) => r.status() >= 400 && errors.push(`${where}: ${r.status()} ${r.url()}`))
  return page
}

async function captureApp(url, name, viewport) {
  const mobile = name === 'mobile'
  const page = await openPage(
    { viewport, deviceScaleFactor: 2, isMobile: mobile, hasTouch: mobile },
    name,
  )
  await page.goto(url)
  await page.evaluate(() => document.fonts.ready)

  await inspect(page, name, 1)
  await testRecordToggle(page, name)
  await page.getByRole('button', { name: 'See what is live today vs. planned next' }).click()

  await inspect(page, name, 2)
  if (mobile) await testFoldedCards(page)
  await page.getByRole('button', { name: 'Try how Energy flows inside 100%' }).click()

  await inspect(page, name, 3)
  await testEnergy(page, name)
  await testSources(page, name)
  if (!mobile) await testArrowKeys(page)
  await page.getByRole('button', { name: 'Start over' }).click()
  await waitForStep(page, 1)
  assert.equal(await page.getByRole('button', { name: 'Next', exact: true }).count(), 0, 'one forward button per screen')
  await page.context().close()
}

/** Checks one screen as it first appears, then saves it. */
async function inspect(page, name, step) {
  await waitForStep(page, step)
  await page.mouse.move(0, 0)
  await settle(page)
  // Only the phone's Energy screen may scroll, and only to its closing links.
  await checkLayout(page, `${name} screen ${step}`, { fits: !(name === 'mobile' && step === 3) })
  await page.screenshot({ path: `exports/captures/${name}-step-${step}.png` })
}

async function waitForStep(page, step) {
  await page.locator(`[aria-current=step][aria-label^="${step} "]`).waitFor({ timeout: 5000 })
}

/** Waits for running CSS transitions, so captures show the final state. */
async function settle(page) {
  await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished.catch(() => {}))))
}

async function checkLayout(page, where, { fits = false } = {}) {
  const found = await page.evaluate(() => {
    const root = document.documentElement
    const visible = (el) => el.checkVisibility() && el.getBoundingClientRect().width > 0
    const label = (el) => el.textContent.trim() || el.getAttribute('aria-label')
    return {
      scrollWidth: root.scrollWidth,
      clientWidth: root.clientWidth,
      scrollHeight: root.scrollHeight,
      clientHeight: root.clientHeight,
      outside: [...document.querySelectorAll('main *, header *, nav *')]
        .filter((el) => visible(el) && !el.closest('svg'))
        .filter((el) => el.getBoundingClientRect().right > root.clientWidth + 1 || el.getBoundingClientRect().left < -1)
        .map(label),
      smallTargets: [...document.querySelectorAll('button, a')]
        .filter((el) => visible(el) && el.getBoundingClientRect().height < 47.5)
        .map((el) => `${label(el)} (${Math.round(el.getBoundingClientRect().height)}px)`),
      text: document.body.innerText,
    }
  })
  assert(found.scrollWidth <= found.clientWidth, `${where}: scrollWidth ${found.scrollWidth} > ${found.clientWidth}`)
  if (fits) assert(found.scrollHeight <= found.clientHeight, `${where}: scrolls ${found.scrollHeight - found.clientHeight}px`)
  assert.deepEqual(found.outside, [], `${where}: elements outside the viewport`)
  assert.deepEqual(found.smallTargets, [], `${where}: touch targets under 48px`)
  assert.deepEqual(violations(found.text, [...SAFETY_RULES, ...CLAIM_RULES]), [], `${where}: rendered text`)
  console.log(
    `${where}: scrollWidth ${found.scrollWidth} <= ${found.clientWidth}, page height ${found.scrollHeight} in ${found.clientHeight}`,
  )
}

async function testRecordToggle(page, name) {
  const diagram = page.locator('main svg[role=img]')
  const before = await diagram.getAttribute('aria-label')
  await page.getByRole('button', { name: 'One Shared Record' }).click()
  assert.notEqual(await diagram.getAttribute('aria-label'), before, 'the record toggle must change the diagram')
  await settle(page)
  await checkLayout(page, `${name} screen 1, shared record`, { fits: true })
}

async function testFoldedCards(page) {
  const details = (side) => page.locator(`#${side}-details`)
  assert(await details('live').isVisible())
  assert(!(await details('planned').isVisible()))
  await page.locator('[data-side=planned] h2 button').click()
  assert(await details('planned').isVisible(), 'the planned card must open')
  await checkLayout(page, 'mobile screen 2, planned card open')
}

async function readShares(page) {
  const read = async (id) => parseInt(await page.getByTestId(id).textContent(), 10)
  const shares = await Promise.all(MEMBERS.map((m) => read(`share-${m}`)))
  assert.equal(shares.reduce((a, b) => a + b), 100, `shares ${shares} must add up to 100`)
  assert(shares.every((s) => s >= 0), `shares ${shares} must not be negative`)
  assert.equal(await read('total'), 100)
  return shares.join('/')
}

async function testEnergy(page, name) {
  const notice = await page.getByText('Members and amounts are made up for this demo.').boundingBox()
  const bar = await page.getByRole('navigation', { name: 'Move between screens' }).boundingBox()
  assert(notice.y + notice.height <= bar.y, `${name}: the made-up notice must show without scrolling`)
  const press = (label) => page.getByRole('button', { name: label }).click()
  const [work, trade, inactive] = ['Maya finishes useful work', 'Sam trades Energy to Lee', 'Lee stays inactive']
  const path = [await readShares(page)]
  for (const [label, expected] of [
    [work, '46/27/27'],
    [trade, '46/19/35'],
    [inactive, '50/23/27'],
  ]) {
    const line = await page.getByTestId('result').textContent()
    await press(label)
    assert.equal(await readShares(page), expected)
    assert.notEqual(await page.getByTestId('result').textContent(), line, 'the result line must change')
    path.push(expected)
  }
  await settle(page)
  await checkLayout(page, `${name} screen 3, after three actions`)

  for (let i = 0; i < 12; i++) {
    await press(work)
    await readShares(page)
  }
  await press(trade)
  assert.equal(await readShares(page), '100/0/0')
  assert.match(await page.getByTestId('result').textContent(), /nothing moved/)
  await press('Reset')
  assert.equal(await readShares(page), '34/33/33')
  console.log(`${name} Energy demo: ${path.join(' -> ')} -> 100/0/0 -> reset 34/33/33, total 100% at every step`)
}

async function testSources(page, name) {
  await page.getByRole('button', { name: 'Sources' }).click()
  assert(await page.getByRole('dialog').isVisible())
  await checkLayout(page, `${name} sources`)
  await page.keyboard.press('Escape')
  assert(!(await page.getByRole('dialog').isVisible()))
}

async function testArrowKeys(page) {
  await page.keyboard.press('ArrowLeft')
  await waitForStep(page, 2)
  await page.keyboard.press('ArrowRight')
  await waitForStep(page, 3)
  console.log('Arrow keys move between screens')
}

async function captureCards(url) {
  const page = await openPage({ viewport: { width: 1200, height: 1500 } }, 'cards')
  await page.goto(`${url}?mode=cards`)
  await page.evaluate(() => document.fonts.ready)
  const slides = page.locator('[data-slide]')
  assert.equal(await slides.count(), 6)
  const images = []
  for (let i = 0; i < 6; i++) {
    const slide = slides.nth(i)
    const clipped = await slide.evaluate((el) => {
      const box = el.getBoundingClientRect()
      const footer = el.querySelector('footer').getBoundingClientRect()
      return [...el.querySelectorAll('*')].some((child) => {
        const r = child.getBoundingClientRect()
        const overFooter = !child.closest('footer') && r.bottom > footer.top + 1
        return r.right > box.right - 40 || r.bottom > box.bottom || overFooter
      })
    })
    assert(!clipped, `slide ${i + 1}: content is cut off or runs into the footer`)
    assert.deepEqual(violations(await slide.innerText(), [...SAFETY_RULES, ...CLAIM_RULES]), [])
    const path = `exports/cards/slide-0${i + 1}.png`
    const png = await slide.screenshot({ path })
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 1500], `${path} size`)
    images.push(path)
  }
  console.log('6 slides saved at 1200x1500')

  await page.setViewportSize({ width: 1500, height: 1260 })
  await page.setContent(
    `<body style="margin:0;padding:24px;background:#d9d7cf;display:grid;grid-template-columns:repeat(3,1fr);gap:24px">${images
      .map((path) => `<img style="width:100%;display:block" src="data:image/png;base64,${readFileSync(path, 'base64')}">`)
      .join('')}</body>`,
  )
  await page.screenshot({ path: 'exports/contact-sheet.png', fullPage: true })
  await page.context().close()
}
