/**
 * Reusable page section header with an optional subtitle and right-side actions.
 */
export default function PageHeader({ title, subtitle, children }) {
  return (
    <div className="mb-4">
      <div className="d-flex align-items-start justify-content-between">
        <div>
          <h2 className="page-section-title mb-0">{title}</h2>
          {subtitle && (
            <p className="text-muted mb-0 mt-1" style={{ fontSize: '11px' }}>
              {subtitle}
            </p>
          )}
        </div>
        {children && <div className="ms-3">{children}</div>}
      </div>
      <hr className="page-section-divider mt-2" />
    </div>
  )
}
