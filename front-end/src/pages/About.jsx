import PageHeader from '../components/ui/PageHeader'

const KEY_FACTS = [
  { icon: 'ti-calendar',  label: 'Experience',   value: '28+ Years' },
  { icon: 'ti-school',    label: 'Education',    value: 'Dual MBA — Finance & IT' },
  { icon: 'ti-building',  label: 'Organisation', value: 'REDIVAC Technologies' },
  { icon: 'ti-briefcase', label: 'Role',         value: 'Founder & Managing Director' },
  { icon: 'ti-map-pin',   label: 'Location',     value: 'Bangalore, India' },
]

const EXPERTISE = [
  'Technology Leadership', 'Business Management', 'Software Development',
  'Data Engineering', 'Cloud Architecture', 'AI & ML Solutions',
  'Strategic Consulting', 'Training & Mentoring', 'Finance', 'Information Technology',
]

const COMPANY_CONTACTS = [
  { icon: 'ti-mail',  label: 'info@redivac.co.in' },
  { icon: 'ti-phone', label: '+91-63812-49998' },
  { icon: 'ti-map-pin', label: 'Bangalore (HQ) & Madurai' },
  { icon: 'ti-globe', label: 'www.redivac.co.in' },
]

export default function About() {
  return (
    <div>
      <PageHeader title="About" subtitle="Leadership profile" />

      <div className="row g-3">
        {/* Left column: avatar + key facts */}
        <div className="col-md-4">
          <div className="card text-center">
            <div className="card-body py-4">
              {/* Avatar placeholder */}
              <div
                className="mx-auto mb-3 d-flex align-items-center justify-content-center rounded-circle"
                style={{
                  width: 80,
                  height: 80,
                  background: 'linear-gradient(135deg, #3d52a0, #7091e6)',
                  color: '#fff',
                  fontSize: '2rem',
                }}
              >
                <i className="ti ti-user" />
              </div>

              <h4
                className="mb-0"
                style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--tblr-primary)' }}
              >
                Ramkumar Dhamodharan
              </h4>
              <p className="text-muted mb-1" style={{ fontSize: '11px' }}>
                Founder &amp; Managing Director
              </p>
              <p className="text-muted mb-3" style={{ fontSize: '11px' }}>
                <i className="ti ti-building me-1" />
                REDIVAC Technologies Private Ltd.
              </p>

              <a
                href="https://www.linkedin.com/in/ramkumar-j-d-57423611/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-primary d-inline-flex align-items-center gap-1"
              >
                <i className="ti ti-brand-linkedin" />
                LinkedIn Profile
              </a>
            </div>
          </div>

          {/* Key Facts */}
          <div className="card mt-3">
            <div className="card-header">
              <h5
                className="card-title mb-0"
                style={{ fontSize: '12px', fontWeight: 600, color: 'var(--tblr-primary)' }}
              >
                <i className="ti ti-id-badge me-2" />Key Facts
              </h5>
            </div>
            <div className="list-group list-group-flush">
              {KEY_FACTS.map((f) => (
                <div
                  key={f.label}
                  className="list-group-item d-flex align-items-center gap-2 px-3 py-2"
                >
                  <i className={`ti ${f.icon} text-primary flex-shrink-0`} />
                  <div>
                    <div
                      className="text-muted"
                      style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.5px' }}
                    >
                      {f.label}
                    </div>
                    <div className="fw-semibold" style={{ fontSize: '12px' }}>{f.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: bio + expertise + company */}
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h5
                className="card-title mb-0"
                style={{ fontSize: '12px', fontWeight: 600, color: 'var(--tblr-primary)' }}
              >
                <i className="ti ti-file-description me-2" />Professional Summary
              </h5>
            </div>
            <div className="card-body">
              <p style={{ fontSize: '12px', lineHeight: 1.85 }} className="mb-3">
                Ramkumar brings over <strong>28 years of extensive experience</strong> in technology
                leadership and business management, holding dual MBA degrees in Finance and Information
                Technology. As Founder and Managing Director of REDIVAC Technologies, he bridges the gap
                between innovation and implementation to help businesses thrive in the digital era.
              </p>
              <p style={{ fontSize: '12px', lineHeight: 1.85 }} className="mb-3">
                Under his leadership, REDIVAC was established in 2021 and has grown to operate from two
                strategic locations — Bangalore (Headquarters) and Madurai — delivering cutting-edge
                software development, comprehensive training, and strategic consulting services across
                diverse industries globally.
              </p>
              <p style={{ fontSize: '12px', lineHeight: 1.85 }} className="mb-0">
                His commitment to <strong>technical excellence, integrity, and client-centricity</strong>{' '}
                drives REDIVAC&apos;s mission to transform businesses through intelligent technology
                solutions that create lasting competitive advantage.
              </p>
            </div>
          </div>

          <div className="card mt-3">
            <div className="card-header">
              <h5
                className="card-title mb-0"
                style={{ fontSize: '12px', fontWeight: 600, color: 'var(--tblr-primary)' }}
              >
                <i className="ti ti-tools me-2" />Areas of Expertise
              </h5>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2">
                {EXPERTISE.map((skill) => (
                  <span
                    key={skill}
                    className="badge bg-primary-lt text-primary"
                    style={{ fontSize: '11px' }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="card mt-3">
            <div className="card-header">
              <h5
                className="card-title mb-0"
                style={{ fontSize: '12px', fontWeight: 600, color: 'var(--tblr-primary)' }}
              >
                <i className="ti ti-building me-2" />About REDIVAC Technologies
              </h5>
            </div>
            <div className="card-body">
              <p style={{ fontSize: '12px', lineHeight: 1.85 }} className="mb-3">
                REDIVAC Technologies Private Ltd. is a forward-thinking technology company headquartered
                in Bangalore, Karnataka, India, with a branch office in Madurai, Tamil Nadu. Founded in 2021
                by industry veterans, the company specialises in software development, training, and
                strategic consulting, serving clients across diverse sectors globally.
              </p>
              <div className="row g-2">
                {COMPANY_CONTACTS.map((c) => (
                  <div key={c.label} className="col-sm-6 d-flex align-items-center gap-2">
                    <i className={`ti ${c.icon} text-primary`} style={{ fontSize: '0.95rem' }} />
                    <span style={{ fontSize: '11px' }}>{c.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
