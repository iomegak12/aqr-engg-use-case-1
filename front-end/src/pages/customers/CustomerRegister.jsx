import { useState } from 'react'
import { registerCustomer } from '../../api/customers'

const EMPTY_FORM = {
  customer_name:    '',
  customer_address: '',
  customer_email:   '',
  customer_phone:   '',
  credit_limit:     '',
}

/** Converts a FastAPI 422 detail array into a { fieldName: message } map */
function parseValidationErrors(detail) {
  if (!Array.isArray(detail)) return {}
  return Object.fromEntries(
    detail
      .filter((item) => item.loc?.length)
      .map((item) => [item.loc[item.loc.length - 1], item.msg])
  )
}

export default function CustomerRegister({ onRegistered }) {
  const [form, setForm]           = useState(EMPTY_FORM)
  const [fieldErrors, setFieldErrors] = useState({})
  const [globalError, setGlobalError] = useState(null)
  const [submitting, setSubmitting]   = useState(false)
  const [successRecord, setSuccessRecord] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    setFieldErrors((fe) => ({ ...fe, [name]: undefined }))
    setGlobalError(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFieldErrors({})
    setGlobalError(null)
    setSubmitting(true)

    const payload = {
      ...form,
      credit_limit: parseInt(form.credit_limit, 10),
    }

    try {
      const result = await registerCustomer(payload)
      setSuccessRecord(result)
      setForm(EMPTY_FORM)
      setTimeout(() => {
        setSuccessRecord(null)
        onRegistered?.()
      }, 2800)
    } catch (err) {
      if (err.status === 422) {
        setFieldErrors(parseValidationErrors(err.detail))
      } else if (err.status === 409) {
        const msg = (err.message || '').toLowerCase()
        if (msg.includes('email')) {
          setFieldErrors({ customer_email: 'This email address is already registered.' })
        } else if (msg.includes('phone')) {
          setFieldErrors({ customer_phone: 'This phone number is already registered.' })
        } else {
          setGlobalError(err.message)
        }
      } else if (err.status === 403) {
        setGlobalError(
          'Invalid or missing API key. Please configure it in Settings before proceeding.'
        )
      } else {
        setGlobalError(err.message || 'An unexpected error occurred. Please try again.')
      }
    } finally {
      setSubmitting(false)
    }
  }

  const handleReset = () => {
    setForm(EMPTY_FORM)
    setFieldErrors({})
    setGlobalError(null)
  }

  /* ---- Success state ---- */
  if (successRecord) {
    return (
      <div className="alert alert-success d-flex align-items-start gap-3 py-3">
        <i className="ti ti-circle-check flex-shrink-0 mt-1" style={{ fontSize: '1.4rem' }} />
        <div>
          <strong>Customer registered successfully!</strong>
          <br />
          <span style={{ fontSize: '11px' }}>
            {successRecord.customer_name} (ID #{successRecord.customer_id}) has been created.
            Redirecting to list…
          </span>
        </div>
      </div>
    )
  }

  /* ---- Helper: single field render ---- */
  const Field = ({ name, label, type = 'text', placeholder = '', helpText }) => (
    <div className="mb-3">
      <label className="form-label fw-semibold">{label}</label>
      {helpText && (
        <p className="text-muted mb-1" style={{ fontSize: '11px' }}>{helpText}</p>
      )}
      <input
        type={type}
        name={name}
        className={`form-control${fieldErrors[name] ? ' is-invalid' : ''}`}
        placeholder={placeholder}
        value={form[name]}
        onChange={handleChange}
        autoComplete="off"
      />
      {fieldErrors[name] && (
        <div className="invalid-feedback">{fieldErrors[name]}</div>
      )}
    </div>
  )

  return (
    <form onSubmit={handleSubmit} noValidate>
      {globalError && (
        <div className="alert alert-danger d-flex align-items-center gap-2 mb-3">
          <i className="ti ti-alert-circle flex-shrink-0" />
          {globalError}
        </div>
      )}

      <div className="row">
        <div className="col-md-6">
          <Field
            name="customer_name"
            label="Full Name"
            placeholder="e.g. Arjun Ramesh Iyer"
          />
          <Field
            name="customer_email"
            label="Email Address"
            type="email"
            placeholder="e.g. arjun@example.com"
          />
          <Field
            name="customer_phone"
            label="Phone Number"
            type="tel"
            placeholder="e.g. 9841012345"
          />
        </div>

        <div className="col-md-6">
          {/* Address textarea */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Address</label>
            <textarea
              name="customer_address"
              className={`form-control${fieldErrors.customer_address ? ' is-invalid' : ''}`}
              rows="4"
              placeholder="Full mailing address"
              value={form.customer_address}
              onChange={handleChange}
            />
            {fieldErrors.customer_address && (
              <div className="invalid-feedback">{fieldErrors.customer_address}</div>
            )}
          </div>

          {/* Credit limit */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Credit Limit (INR)</label>
            <input
              type="number"
              name="credit_limit"
              className={`form-control${fieldErrors.credit_limit ? ' is-invalid' : ''}`}
              placeholder="e.g. 25000"
              min="500"
              max="50000"
              value={form.credit_limit}
              onChange={handleChange}
            />
            <div className="form-text">
              <i className="ti ti-info-circle me-1" />
              Accepted range: &#8377;500 – &#8377;50,000
            </div>
            {fieldErrors.credit_limit && (
              <div className="invalid-feedback">{fieldErrors.credit_limit}</div>
            )}
          </div>
        </div>
      </div>

      <div className="d-flex align-items-center gap-2 mt-1">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? (
            <>
              <span className="spinner-border spinner-border-sm me-1" role="status" />
              Registering…
            </>
          ) : (
            <>
              <i className="ti ti-user-plus me-1" />
              Register Customer
            </>
          )}
        </button>
        <button
          type="button"
          className="btn btn-ghost-secondary"
          onClick={handleReset}
          disabled={submitting}
        >
          <i className="ti ti-x me-1" />
          Clear
        </button>
      </div>
    </form>
  )
}
