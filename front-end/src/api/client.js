/**
 * Centralised HTTP client.
 * Reads the API key from localStorage on every request so that key updates
 * take effect immediately without a page reload.
 */
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

export async function request(path, options = {}) {
  const apiKey = localStorage.getItem('api_key') || ''

  const headers = {
    'Content-Type': 'application/json',
    'X-API-Key': apiKey,
    ...(options.headers || {}),
  }

  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers })

  // 204 No Content — return null instead of trying to parse JSON
  if (res.status === 204) return null

  const body = await res.json().catch(() => ({ detail: res.statusText }))

  if (!res.ok) {
    const message =
      typeof body.detail === 'string' ? body.detail : 'Request failed'
    const err = new Error(message)
    err.status = res.status
    err.detail = body.detail
    throw err
  }

  return body
}
