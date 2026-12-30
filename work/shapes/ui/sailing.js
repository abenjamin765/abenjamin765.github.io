import { createFilter } from './kit/filter/filter.js'
import { reveal } from './kit/motion.js'
import { fitFrame } from './frame.js'
fitFrame()

// The one definition all three screens read. States and rules follow sailing.yaml in the Shapes object library.
const sailing = {
  states: {
    'on-time': { status: 'On time', time: '13:00', word: 'On time from berth 2.' },
    boarding: { status: 'Boarding', time: '13:00', word: 'Boarding now at berth 2.' },
    delayed: { status: 'Delayed', time: '13:20', was: '13:00', word: 'Waiting for the tide. Leaving 20 minutes late.' },
    departed: { status: 'Departed', time: '13:00', word: 'On the way. You arrive at 13:45.' },
    cancelled: { status: 'Canceled', time: '13:00', word: 'Canceled. We’ve offered you the next sailing.' },
  },
  actions: {
    delay: { from: ['on-time', 'boarding'], to: 'delayed' },
    restore: { from: ['delayed', 'cancelled'], to: 'on-time' },
    cancel: { from: ['on-time', 'boarding', 'delayed'], to: 'cancelled' },
  },
}

const all = s => [...document.querySelectorAll(s)]
let now
function show(name) {
  const s = sailing.states[now = name]
  const first = !document.body.dataset.state
  document.body.dataset.state = name
  const put = (sel, text) => all(sel).forEach(el => {
    if (el.textContent === text) return
    el.textContent = text
    if (!first && text) reveal([el], 0)
  })
  put('[data-time]', s.time)
  put('[data-was]', s.was ?? '')
  put('[data-status]', s.status)
  put('[data-word]', s.word)
  for (const b of all('[data-action]')) b.setAttribute('aria-disabled', !sailing.actions[b.dataset.action].from.includes(name))
}
const state = createFilter(document.querySelector('#state'), [], { onChange: show })
for (const b of all('[data-action]')) b.onclick = () => {
  const act = sailing.actions[b.dataset.action]
  if (act.from.includes(now)) state.select(act.to)
}
show('on-time')
