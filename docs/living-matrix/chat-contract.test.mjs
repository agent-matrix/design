import { label, motion, step, viewport } from './chat-contract.mjs'

let checks = 0
function check(value) {
  checks++
  if (!value) throw new Error('Chat case ' + checks + ' failed')
}
const release = {
  publisher: 'io.github.example', product_id: 'weather', version: '1.0.0',
  transport: 'stdio', artifact_digest: 'sha256:' + 'a'.repeat(64),
}
const current = {
  release, status: 'verified', checked_at: '2025-01-01T00:00:00Z',
  expires_at: '2025-01-02T00:00:00Z', proof_ref: 'proof:test', runtime: 'python-3.12',
}
const now = Date.parse(current.checked_at)
check(label(current, release, now) === 'Verified on python-3.12')
check(label(current, release, Date.parse(current.expires_at)) === 'Check expired')
check(label(current, release, now - 1) === 'No current proof')
for (const key of Object.keys(release)) {
  check(label(current, { ...release, [key]: 'other' }, now) === 'No current proof')
}
for (const key of ['checked_at', 'expires_at', 'runtime', 'proof_ref', 'release']) {
  check(label({ ...current, [key]: null }, release, now) === 'No current proof')
}
for (const status of ['failed', 'stale', 'uncertain', 'untested', 'unavailable', 'unknown']) {
  check(!label({ ...current, status }, release, now).startsWith('Verified'))
}
for (const [status, message] of [['untested', 'Not tested'], ['unavailable', 'Check unavailable']]) {
  check(label({ status, release }, release, now) === message)
  check(label({ status }, release, now) === 'No current proof')
  for (const key of Object.keys(release)) {
    const other = { ...release, [key]: key === 'version' ? '2.0.0' : 'different' }
    check(label({ status, release: other }, release, now) === 'No current proof')
  }
}
check(label(undefined, release, now) === 'No current proof')
for (const [width, height, keyboard, top] of [
  [320, 568, false, 0], [390, 844, false, 0], [720, 340, false, 0],
  [1440, 900, false, 0], [640, 400, false, 0], [390, 344, true, 76],
]) {
  const box = viewport({ width, height, keyboard, top })
  check(box.width <= width && box.top >= top && box.height + box.top <= height + top)
  check(box.modal === (width <= 800))
  check(box.focus === (width <= 800 ? 'close' : 'composer'))
  if (keyboard) check(box.height === height)
}
const wide = viewport({ width: 1440, height: 900, expanded: true })
check(wide.modal && wide.width === 980 && wide.height === 828)
let state = 'collapsed'
let requests = 0
let navigations = 0
for (const event of ['open', 'submit', 'submit', 'error', 'retry', 'submit', 'content', 'cite']) {
  const result = step(state, event)
  state = result.next
  requests += Number(result.request)
  navigations += Number(result.navigate)
}
check(state === 'cited' && navigations === 0 && requests === 2)
check(step('cited', 'details').navigate)
check(!step('answer', 'details').navigate)
for (const busy of ['pending', 'receiving']) {
  check(step(busy, 'stop').cancel)
  check(step(busy, 'close').cancel)
}
check(step('stopped', 'cite').next === 'stopped')
check(step('collapsed', 'content').next === 'collapsed')
check(step('unavailable', 'retry').next === 'retry')
check(!step('unavailable', 'retry').request)
check(motion.open === 320 && motion.blink === 900 && motion.character === 22)
console.log(checks + ' chat contract checks passed')
