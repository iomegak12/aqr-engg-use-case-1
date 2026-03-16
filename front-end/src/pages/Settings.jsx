import { useState } from 'react'
import PageHeader from '../components/ui/PageHeader'

export default function Settings() {
  const [apiKey, setApiKey]   = useState(() => localStorage.getItem('api_key') || '')
  const [showKey, setShowKey] = useState(false)
  const [saved, setSaved]     = useState(false)

  const handleSave = (e) => {
    e.preventDefault()
    localStorage.setItem('api_key', apiKey.trim())
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleClear = () => {
    setApiKey('')
    localStorage.removeItem('api_key')
    setSaved(false)
  }

  return (
    <div>
      <PageHeader title="Settings" subtitle="Application configuration" />

      <div className="row">
        <div className="col-md-6 col-lg-5">

          {/* API Key card */}
          <div className="card">
            <div className="card-header">
              <h3 className="card-title mb-0" style={{ fontSize: '12px' }}>
                <i className="ti ti-key me-2 text-primary" />
                API Authentication
              </h3>
            </div>
            <div className="card-body">
              <form onSubmit={handleSave}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">API Key</label>
                  <p className="text-muted mb-2" style={{ fontSize: '11px' }}>
                    Enter the API key provided by the backend administrator. It is stored
                    in your browser&apos;s local storage and sent as the{' '}
                    <code>X-API-Key</code> header on every request.
                  </p>
                  <div className="input-group">
                    <input
                      type={showKey ? 'text' : 'password'}
                      className="form-control"
                      placeholder="Paste your API key here"
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      autoComplete="off"
                      spellCheck="false"
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => setShowKey((s) => !s)}
                      title={showKey ? 'Hide key' : 'Show key'}
                    >
                      <i className={`ti ${showKey ? 'ti-eye-off' : 'ti-eye'}`} />
                    </button>
                  </div>
                  <div className="form-text d-flex align-items-center gap-1 mt-1">
                    <i className="ti ti-lock" />
                    Stored locally — never exposed in the UI or logs.
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2 flex-wrap">
                  <button type="submit" className="btn btn-primary">
                    <i className="ti ti-device-floppy me-1" />
                    Save
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost-secondary"
                    onClick={handleClear}
                  >
                    <i className="ti ti-trash me-1" />
                    Clear
                  </button>
                  {saved && (
                    <span
                      className="text-success d-flex align-items-center gap-1"
                      style={{ fontSize: '12px' }}
                    >
                      <i className="ti ti-circle-check" />
                      Saved successfully
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Info card */}
          <div className="card mt-3">
            <div className="card-body py-3">
              <div className="d-flex align-items-start gap-2">
                <i className="ti ti-info-circle text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="mb-1 fw-semibold" style={{ fontSize: '12px' }}>
                    How to configure
                  </p>
                  <ol className="mb-0 ps-3" style={{ fontSize: '11px', lineHeight: 1.9 }}>
                    <li>Obtain a valid API key from the backend administrator.</li>
                    <li>Paste it in the field above and click <strong>Save</strong>.</li>
                    <li>
                      Navigate to <strong>Customers</strong> to start using the API.
                    </li>
                    <li>
                      A missing or invalid key returns a{' '}
                      <strong>403 Forbidden</strong> error on all customer endpoints.
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
