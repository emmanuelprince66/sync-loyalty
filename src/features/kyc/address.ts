import { NIGERIAN_STATES } from './tiers'

/** Maps a provider's state ("Lagos State", "Federal Capital Territory", "FCT") onto NIGERIAN_STATES, or ''. */
export const matchKycState = (raw?: string | null): string => {
  const name = (raw || '').toLowerCase().replace(/\s+state$/, '').trim()
  if (!name) return ''
  if (/capital territory|^fct|^abuja$/.test(name)) return NIGERIAN_STATES.find(state => /abuja|fct/i.test(state)) ?? ''
  return NIGERIAN_STATES.find(state => state.toLowerCase() === name) ?? ''
}

/**
 * The line sent to upgrade_account, which takes a single address string: "14 Allen Avenue, Ikeja, Lagos".
 * City and state are added unless the street already says them, so the street alone is never sent.
 */
export const fullKycAddress = (street?: string | null, city?: string | null, state?: string | null): string => {
  const parts = [(street || '').trim()]
  const has = (part: string) => parts.join(', ').toLowerCase().includes(part.toLowerCase())
  const fct = /abuja|fct/i.test(state || '')
  const stateLabel = fct ? 'FCT' : (state || '').trim()
  if (city?.trim() && !has(city.trim())) parts.push(city.trim())
  if (stateLabel && !(fct ? has('fct') || has('capital territory') : has(stateLabel))) parts.push(stateLabel)
  return parts.filter(Boolean).join(', ')
}
