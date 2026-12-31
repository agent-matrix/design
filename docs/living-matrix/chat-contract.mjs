// Executable acceptance examples, with no UI mount, browser storage or network calls.
export const motion = Object.freeze({
  open: 320, line: 280, rain: 65, character: 22, blink: 900, disclosure: 260,
})

export const actions = Object.freeze({
  collapsed: { open: 'composing' },
  composing: { submit: 'pending', close: 'collapsed' },
  pending: { content: 'receiving', stop: 'stopped', error: 'unavailable', close: 'collapsed' },
  receiving: { finish: 'answer', cite: 'cited', stop: 'stopped', error: 'unavailable', close: 'collapsed' },
  stopped: { retry: 'retry', edit: 'composing', close: 'collapsed' },
  cited: { details: 'cited', edit: 'composing', close: 'collapsed' },
  answer: { edit: 'composing', close: 'collapsed' },
  unavailable: { retry: 'retry', edit: 'composing', close: 'collapsed' },
  retry: { edit: 'composing', submit: 'pending', close: 'collapsed' },
})

export function step(state, event) {
  const next = Object.hasOwn(actions, state) && Object.hasOwn(actions[state], event)
    ? actions[state][event] : state
  return {
    next,
    request: event === 'submit' && (state === 'retry' || state === 'composing'),
    navigate: state === 'cited' && event === 'details',
    cancel: ['pending', 'receiving'].includes(state) && ['stop', 'close'].includes(event),
  }
}

export function viewport({ width, height, top = 0, keyboard = false, expanded = false }) {
  const sheet = width <= 800
  if (expanded && !sheet) {
    return { width: Math.min(980, width * 0.94), height: height * 0.92,
      top: top + height * 0.04, modal: true, focus: 'composer' }
  }
  const full = sheet && (expanded || keyboard || height < 505)
  const h = full ? height : sheet ? Math.round(height * 0.88) : Math.min(760, height - 48)
  return {
    width: full || sheet ? width : Math.min(460, width - 48),
    height: h,
    top: top + height - h - (full || sheet ? 0 : 24),
    modal: full || sheet,
    focus: sheet ? 'close' : 'composer',
  }
}

const fields = ['publisher', 'product_id', 'version', 'transport', 'artifact_digest']
const nonempty = s => typeof s === 'string' && s.trim().length > 0
const instant = s => nonempty(s) && /T.*(Z|[+-]\d\d:\d\d)$/.test(s) ? Date.parse(s) : NaN

// Feed only the latest public Hub read and the separately selected release.
export function label(proof, selected, now) {
  const unknown = 'No current proof'
  if (proof?.status === 'unavailable') return 'Check unavailable'
  if (proof?.status === 'untested') return 'Not tested'
  if (!fields.every(k => nonempty(selected?.[k]) && proof?.release?.[k] === selected[k])
      || !/^sha256:[a-f0-9]{64}$/.test(selected.artifact_digest)) return unknown
  if (proof.status === 'stale') return 'Check expired'
  const start = instant(proof.checked_at)
  const end = instant(proof.expires_at)
  if (!Number.isFinite(now) || !(start < end && start <= now)) return unknown
  if (end <= now) return 'Check expired'
  if (proof.status === 'failed') return 'Check failed'
  if (proof.status === 'uncertain') return 'Inconclusive'
  if (proof.status !== 'verified' || !nonempty(proof.runtime) || !nonempty(proof.proof_ref)) return unknown
  return 'Verified on ' + proof.runtime
}
