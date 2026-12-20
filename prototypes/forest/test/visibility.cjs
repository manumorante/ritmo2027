// Optional browser regression. Serve the built files in memory, without a network or server.
const assert = require('node:assert/strict')
const { join, resolve } = require('node:path')
const { test } = require('node:test')
const { chromium } = require('playwright')

const dist = resolve(process.argv[2] || 'dist')
const changes = [
  [85, 775],
  [150, 802],
  [220, 825],
  [285, 844],
  [1230, 823],
  [1270, 803],
  [1310, 782],
  [1350, 761],
]

// Read in a microtask after each canvas insertion or buffer resize, before the next paint.
// A screenshot taken after the next requestAnimationFrame would miss the blank frame.
function observeArtwork() {
  const probe = document.createElement('canvas')
  probe.width = 80
  probe.height = 140
  const ctx = probe.getContext('2d', { willReadFrequently: true })
  window.framesChecked = []
  const observer = new MutationObserver((records) => {
    const canvas = document.querySelector('.artwork canvas')
    if (!canvas || !records.some((r) => r.target === canvas || [...r.addedNodes].includes(canvas)))
      return
    ctx.clearRect(0, 0, 80, 140)
    ctx.drawImage(canvas, 0, 0, 80, 140)
    const forest = window.scrollY < 500
    const { data } = forest ? ctx.getImageData(16, 50, 48, 65) : ctx.getImageData(0, 116, 22, 24)
    let visible = 0
    for (let i = 3; i < data.length; i += 4) if (data[i] > 8) visible++
    window.framesChecked.push({ height: canvas.height, layer: forest ? 'woods' : 'bloom', visible })
  })
  observer.observe(document, {
    subtree: true,
    attributes: true,
    attributeFilter: ['width', 'height'],
    childList: true,
  })
}

function nextPaint(page) {
  return page.evaluate(
    () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))),
  )
}

test('the forest and poppy survive startup and viewport height changes during scroll', async (t) => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM,
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  })
  t.after(() => browser.close())
  const page = await browser.newPage({
    viewport: { width: 390, height: 750 },
    isMobile: true,
    hasTouch: true,
  })
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.route('**/*', (route) =>
    route.fulfill({ path: join(dist, new URL(route.request().url()).pathname) }),
  )
  await page.addInitScript(observeArtwork)
  await page.goto('http://ritmo.test/index.html')
  await page.locator('.artwork canvas').waitFor({ timeout: 10000 })
  await nextPaint(page)
  for (const [scroll, height] of changes) {
    await page.evaluate((y) => window.scrollTo(0, y), scroll)
    await nextPaint(page)
    await page.setViewportSize({ width: 390, height })
    await nextPaint(page)
  }
  const samples = await page.evaluate(() => window.framesChecked)
  t.diagnostic(JSON.stringify(samples))
  assert.deepEqual(
    samples.map((s) => s.height),
    [750, ...changes.map(([, height]) => height)],
  )
  assert.deepEqual(
    samples.filter((s) => s.visible === 0),
    [],
    'No cleared surface may reach a paint boundary',
  )

  await page.locator('.artwork canvas').evaluate((canvas) => {
    canvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()
  })
  await page.locator('.artwork .fallback').waitFor({ timeout: 5000 })
  assert.equal(
    await page
      .locator('.fallback i')
      .nth(2)
      .evaluate((node) => node.style.opacity),
    '1',
  )
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.locator('.artwork .fallback').waitFor({ state: 'detached' })
  assert.equal(await page.locator('.artwork canvas').count(), 0)
  assert.deepEqual(errors, [])
})
