import { createRoot } from 'react-dom/client'
import { lazy, Suspense, type ComponentType } from 'react'
import '../kit/stageshow.css'
import './site-look.css'

// Each demo lives in src/demos/<name>/index.tsx and is loaded only on pages that use it.
const demos = import.meta.glob<{ default: ComponentType }>('./demos/*/index.tsx')

export function mount(el: HTMLElement) {
  const load = demos[`./demos/${el.dataset.stage}/index.tsx`]
  if (!load) return console.warn('Unknown stage', el.dataset.stage)
  const Demo = lazy(load)
  createRoot(el).render(<Suspense fallback={null}><Demo /></Suspense>)
}

document.querySelectorAll<HTMLElement>('[data-stage]').forEach(mount)
