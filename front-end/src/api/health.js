/**
 * Health API — no authentication required.
 * Uses a plain fetch (not the authenticated client) as per API spec.
 */
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

export async function getHealth() {
  const res = await fetch(`${BASE_URL}/health`)
  if (!res.ok) throw new Error('Health check failed')
  return res.json()
}
