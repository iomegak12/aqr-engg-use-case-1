/**
 * HealthBadge — small pill in the top navbar showing API status.
 * status: 'ok' | 'down' | 'unknown'
 */
export default function HealthBadge({ status }) {
  const label =
    status === 'ok'      ? 'API Online'  :
    status === 'down'    ? 'API Offline' :
    'Checking…'

  return (
    <span className="health-badge" title={`API status: ${label}`}>
      <span className={`health-dot ${status}`} />
      {label}
    </span>
  )
}
