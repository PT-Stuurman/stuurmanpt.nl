import type { IntakePlan } from './content'

/** Tiny event bus so the menu can open a plan sheet and a plan can preselect the intake. */
export const openPlan = (id: string) => window.dispatchEvent(new CustomEvent('plan:open', { detail: id }))
export const choosePlan = (plan: IntakePlan) => {
  window.dispatchEvent(new CustomEvent('plan:choose', { detail: plan }))
  document.getElementById('intake')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}
