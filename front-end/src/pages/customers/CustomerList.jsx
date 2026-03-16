import { useState, useEffect, useCallback } from 'react'
import { getAllCustomers, archiveCustomer } from '../../api/customers'

export default function CustomerList() {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading]     = useState(true)
  const [error, setError]         = useState(null)
  const [confirmId, setConfirmId] = useState(null)
  const [archiving, setArchiving] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await getAllCustomers()
      setCustomers(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  const handleArchive = async (id) => {
    setArchiving(id)
    try {
      await archiveCustomer(id)
      setCustomers((prev) => prev.filter((c) => c.customer_id !== id))
      setConfirmId(null)
    } catch (err) {
      alert(`Archive failed: ${err.message}`)
    } finally {
      setArchiving(null)
    }
  }

  /* ---- Loading state ---- */
  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border spinner-border-sm text-primary" role="status" />
        <p className="text-muted mt-2 mb-0" style={{ fontSize: '12px' }}>
          Loading customers…
        </p>
      </div>
    )
  }

  /* ---- Error state ---- */
  if (error) {
    return (
      <div className="alert alert-danger d-flex align-items-center gap-2">
        <i className="ti ti-alert-circle flex-shrink-0" />
        <div>
          <strong>Failed to load customers.</strong> {error}
          <button className="btn btn-sm btn-ghost-danger ms-3" onClick={load}>
            <i className="ti ti-refresh me-1" />Retry
          </button>
        </div>
      </div>
    )
  }

  /* ---- Empty state ---- */
  if (customers.length === 0) {
    return (
      <div className="empty py-5">
        <div className="empty-icon">
          <i className="ti ti-users" style={{ fontSize: '2.5rem', color: 'var(--tblr-primary)' }} />
        </div>
        <p className="empty-title">No active customers</p>
        <p className="empty-subtitle text-muted">
          There are no active customer records yet. Use the <strong>Register</strong> tab to add one.
        </p>
      </div>
    )
  }

  /* ---- Table ---- */
  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-2">
        <span className="text-muted" style={{ fontSize: '11px' }}>
          {customers.length} active customer{customers.length !== 1 ? 's' : ''}
        </span>
        <button className="btn btn-sm btn-ghost-secondary" onClick={load}>
          <i className="ti ti-refresh me-1" />Refresh
        </button>
      </div>

      <div className="table-responsive">
        <table className="table table-hover table-sm align-middle mb-0">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th className="text-end">Credit Limit</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.customer_id}>
                <td className="text-muted" style={{ fontSize: '11px' }}>
                  #{c.customer_id}
                </td>
                <td className="fw-semibold">{c.customer_name}</td>
                <td>{c.customer_email}</td>
                <td>{c.customer_phone}</td>
                <td className="text-end">
                  &#8377;{c.credit_limit.toLocaleString('en-IN')}
                </td>
                <td>
                  <span className="badge bg-success-lt text-success">
                    {c.active_status}
                  </span>
                </td>
                <td className="text-end">
                  {confirmId === c.customer_id ? (
                    <span className="d-inline-flex align-items-center gap-1">
                      <span className="text-muted me-1" style={{ fontSize: '11px' }}>
                        Archive?
                      </span>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleArchive(c.customer_id)}
                        disabled={archiving === c.customer_id}
                      >
                        {archiving === c.customer_id ? (
                          <span className="spinner-border spinner-border-sm" />
                        ) : (
                          'Confirm'
                        )}
                      </button>
                      <button
                        className="btn btn-sm btn-ghost-secondary"
                        onClick={() => setConfirmId(null)}
                      >
                        Cancel
                      </button>
                    </span>
                  ) : (
                    <button
                      className="btn btn-sm btn-ghost-warning d-inline-flex align-items-center gap-1"
                      onClick={() => setConfirmId(c.customer_id)}
                    >
                      <i className="ti ti-archive" style={{ fontSize: '0.9rem' }} />
                      Archive
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
