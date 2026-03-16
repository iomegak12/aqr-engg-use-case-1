import { useState } from 'react'
import { searchCustomers } from '../../api/customers'

const EMPTY_PARAMS = { name: '', address: '', email: '' }

export default function CustomerSearch() {
  const [params, setParams]   = useState(EMPTY_PARAMS)
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)

  const hasValue = Object.values(params).some((v) => v.trim() !== '')

  const handleChange = (e) => {
    const { name, value } = e.target
    setParams((p) => ({ ...p, [name]: value }))
  }

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!hasValue) return

    setLoading(true)
    setError(null)

    try {
      const filtered = Object.fromEntries(
        Object.entries(params).filter(([, v]) => v.trim() !== '')
      )
      const data = await searchCustomers(filtered)
      setResults(data)
    } catch (err) {
      setError(err.message)
      setResults(null)
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setParams(EMPTY_PARAMS)
    setResults(null)
    setError(null)
  }

  return (
    <div>
      {/* Search form */}
      <form onSubmit={handleSearch} className="mb-4">
        <div className="row g-3">
          <div className="col-md-4">
            <label className="form-label fw-semibold">Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Partial match"
              value={params.name}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="text"
              name="email"
              className="form-control"
              placeholder="Partial match"
              value={params.email}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label fw-semibold">Address</label>
            <input
              type="text"
              name="address"
              className="form-control"
              placeholder="Partial match"
              value={params.address}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="d-flex align-items-center gap-2 mt-3 flex-wrap">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={!hasValue || loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-1" role="status" />
                Searching…
              </>
            ) : (
              <>
                <i className="ti ti-search me-1" />
                Search
              </>
            )}
          </button>

          {(hasValue || results !== null) && (
            <button type="button" className="btn btn-ghost-secondary" onClick={handleClear}>
              <i className="ti ti-x me-1" />
              Clear
            </button>
          )}

          {!hasValue && (
            <span className="text-muted d-flex align-items-center gap-1" style={{ fontSize: '11px' }}>
              <i className="ti ti-info-circle" />
              Enter at least one field to enable search. Multiple fields use AND logic.
            </span>
          )}
        </div>
      </form>

      {/* Error */}
      {error && (
        <div className="alert alert-danger d-flex align-items-center gap-2">
          <i className="ti ti-alert-circle flex-shrink-0" />
          {error}
        </div>
      )}

      {/* Results */}
      {results !== null && !loading && (
        <>
          <div className="d-flex align-items-center mb-2">
            <span className="text-muted" style={{ fontSize: '11px' }}>
              {results.length === 0
                ? 'No customers matched your search criteria.'
                : `${results.length} result${results.length !== 1 ? 's' : ''} found`}
            </span>
          </div>

          {results.length === 0 ? (
            <div className="empty py-4">
              <div className="empty-icon">
                <i className="ti ti-search-off" style={{ fontSize: '2rem', color: 'var(--tblr-muted)' }} />
              </div>
              <p className="empty-title">No results found</p>
              <p className="empty-subtitle text-muted">
                Try different or broader search terms.
              </p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover table-sm align-middle mb-0">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Address</th>
                    <th className="text-end">Credit Limit</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((c) => (
                    <tr key={c.customer_id}>
                      <td className="text-muted" style={{ fontSize: '11px' }}>
                        #{c.customer_id}
                      </td>
                      <td className="fw-semibold">{c.customer_name}</td>
                      <td>{c.customer_email}</td>
                      <td>{c.customer_phone}</td>
                      <td
                        style={{
                          maxWidth: 180,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                        title={c.customer_address}
                      >
                        {c.customer_address}
                      </td>
                      <td className="text-end">
                        &#8377;{c.credit_limit.toLocaleString('en-IN')}
                      </td>
                      <td>
                        <span
                          className={`badge bg-${
                            c.active_status === 'active' ? 'success' : 'secondary'
                          }-lt text-${
                            c.active_status === 'active' ? 'success' : 'secondary'
                          }`}
                        >
                          {c.active_status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  )
}
