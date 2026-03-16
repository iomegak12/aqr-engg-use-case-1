import { useState, useEffect } from 'react'
import { getHealth } from '../api/health.js'

/**
 * Polls GET /health at the given interval (default 30 s).
 * Returns { status: 'ok' | 'down' | 'unknown', timestamp }
 */
export function useHealth(interval = 30_000) {
  const [health, setHealth] = useState({ status: 'unknown', timestamp: null })

  useEffect(() => {
    let cancelled = false

    const check = async () => {
      try {
        const data = await getHealth()
        if (!cancelled) setHealth({ status: data.status, timestamp: data.timestamp })
      } catch {
        if (!cancelled) setHealth({ status: 'down', timestamp: null })
      }
    }

    check()
    const id = setInterval(check, interval)
    return () => {
      cancelled = true
      clearInterval(id)
    }
  }, [interval])

  return health
}
