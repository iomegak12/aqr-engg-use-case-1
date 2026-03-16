import PageHeader from '../components/ui/PageHeader'

const OFFICES = [
  {
    label: 'Headquarters',
    icon: 'ti-building',
    name: 'REDIVAC Technologies Private Ltd.',
    address: 'Bangalore, Karnataka, India',
  },
  {
    label: 'Branch Office',
    icon: 'ti-building',
    name: 'REDIVAC Technologies Private Ltd.',
    address: 'Madurai, Tamil Nadu, India',
  },
]

const CONTACT_DETAILS = [
  { icon: 'ti-mail',  label: 'Email',   value: 'info@redivac.co.in' },
  { icon: 'ti-phone', label: 'Phone',   value: '+91-63812-49998' },
  { icon: 'ti-globe', label: 'Website', value: 'www.redivac.co.in' },
]

export default function Contact() {
  return (
    <div>
      <PageHeader title="Contact" subtitle="Get in touch with REDIVAC Technologies" />

      <div className="row g-3">
        {/* Left: offices + contact details */}
        <div className="col-md-5">
          {OFFICES.map((o) => (
            <div className="card mb-3" key={o.label}>
              <div className="card-header">
                <h5
                  className="card-title mb-0"
                  style={{ fontSize: '12px', fontWeight: 600, color: 'var(--tblr-primary)' }}
                >
                  <i className={`ti ${o.icon} me-2`} />
                  {o.label}
                </h5>
              </div>
              <div className="card-body py-3">
                <p className="fw-semibold mb-1" style={{ fontSize: '12px' }}>{o.name}</p>
                <p className="text-muted mb-0" style={{ fontSize: '11px' }}>{o.address}</p>
              </div>
            </div>
          ))}

          <div className="card">
            <div className="card-header">
              <h5
                className="card-title mb-0"
                style={{ fontSize: '12px', fontWeight: 600, color: 'var(--tblr-primary)' }}
              >
                <i className="ti ti-address-book me-2" />Contact Details
              </h5>
            </div>
            <div className="list-group list-group-flush">
              {CONTACT_DETAILS.map((c) => (
                <div
                  key={c.label}
                  className="list-group-item d-flex align-items-center gap-2 px-3 py-2"
                >
                  <i className={`ti ${c.icon} text-primary flex-shrink-0`} />
                  <div>
                    <div
                      className="text-muted"
                      style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.5px' }}
                    >
                      {c.label}
                    </div>
                    <div className="fw-semibold" style={{ fontSize: '12px' }}>{c.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: contact form */}
        <div className="col-md-7">
          <div className="card">
            <div className="card-header">
              <h5
                className="card-title mb-0"
                style={{ fontSize: '12px', fontWeight: 600, color: 'var(--tblr-primary)' }}
              >
                <i className="ti ti-send me-2" />Send a Message
              </h5>
            </div>
            <div className="card-body">
              <p className="text-muted mb-3" style={{ fontSize: '11px' }}>
                Interested in our services or want to discuss a project? Fill in the form below and
                our team will get back to you shortly.
              </p>
              <form>
                <div className="row g-3">
                  <div className="col-sm-6">
                    <label className="form-label fw-semibold">Name</label>
                    <input type="text" className="form-control" placeholder="Your full name" />
                  </div>
                  <div className="col-sm-6">
                    <label className="form-label fw-semibold">Email</label>
                    <input type="email" className="form-control" placeholder="you@example.com" />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Subject</label>
                    <input type="text" className="form-control" placeholder="e.g. Project Inquiry" />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Message</label>
                    <textarea
                      className="form-control"
                      rows="5"
                      placeholder="How can we help you?"
                    />
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn btn-primary">
                      <i className="ti ti-send me-1" />
                      Send Message
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
