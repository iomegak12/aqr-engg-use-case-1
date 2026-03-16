import PageHeader from '../components/ui/PageHeader'

const SERVICES = [
  {
    icon: 'ti-world-www',
    title: 'Web & Mobile Application',
    desc: 'Custom web applications, PWAs, and native or cross-platform mobile apps with responsive UI/UX and robust APIs.',
  },
  {
    icon: 'ti-cloud',
    title: 'Cloud Native Development',
    desc: 'Cloud Native application design enabling scalable, resilient, and agile digital systems with a cloud-first approach.',
  },
  {
    icon: 'ti-chart-bar',
    title: 'Business & Data Analytics',
    desc: 'End-to-end analytics solutions specialising in data engineering, advanced analytics, and data visualisation.',
  },
  {
    icon: 'ti-brain',
    title: 'AI Solutions',
    desc: 'AI-powered solutions that transform data into intelligence and turn automation into competitive advantage.',
  },
  {
    icon: 'ti-link',
    title: 'Blockchain Solutions',
    desc: 'Blockchain application development enabling secure, transparent, and efficient digital ecosystems.',
  },
  {
    icon: 'ti-network',
    title: 'System Integration',
    desc: 'Seamless integration connecting disparate systems, applications, and data sources into unified environments.',
  },
]

const VALUES = [
  { icon: 'ti-award',       label: 'Excellence',        desc: 'We pursue the highest standards in everything we do.' },
  { icon: 'ti-bulb',        label: 'Innovation',        desc: 'We continuously explore new ideas and approaches.' },
  { icon: 'ti-shield',      label: 'Integrity',         desc: 'We operate with honesty, transparency, and ethical conduct.' },
  { icon: 'ti-users',       label: 'Client-Centricity', desc: "We prioritise our clients' success above all else." },
  { icon: 'ti-hierarchy',   label: 'Collaboration',     desc: 'We believe in the power of teamwork and partnership.' },
]

const INDUSTRIES = [
  'Banking & Finance', 'Healthcare', 'Retail & E-commerce',
  'Manufacturing', 'Education', 'Logistics',
  'Telecommunications', 'Media & Entertainment',
]

const WHY_US = [
  { icon: 'ti-code',        title: 'Technical Excellence',  desc: 'Top-tier talent with expertise across cutting-edge technologies.' },
  { icon: 'ti-chart-line',  title: 'Business Understanding', desc: 'Focused on delivering business value, not just technical solutions.' },
  { icon: 'ti-adjustments', title: 'Flexible Engagement',   desc: 'Various engagement models tailored to your specific needs.' },
  { icon: 'ti-checks',      title: 'Quality Assurance',     desc: 'Rigorous QA processes ensuring reliable and robust solutions.' },
  { icon: 'ti-book',        title: 'Knowledge Transfer',    desc: 'Transparency and knowledge sharing throughout our engagements.' },
  { icon: 'ti-handshake',   title: 'Long-term Partnership', desc: 'Building lasting relationships based on trust and mutual success.' },
]

export default function Home() {
  return (
    <div>
      {/* Hero Banner */}
      <div className="row mb-4">
        <div className="col-12">
          <div
            className="card border-0"
            style={{
              background: 'linear-gradient(135deg, #3d52a0 0%, #7091e6 100%)',
              borderRadius: 8,
            }}
          >
            <div className="card-body py-4 px-4">
              <div className="row align-items-center">
                <div className="col-md-9">
                  <p
                    className="fw-semibold mb-1 text-uppercase"
                    style={{ color: 'rgba(255,255,255,0.7)', fontSize: '10px', letterSpacing: '1.2px' }}
                  >
                    REDIVAC Technologies Private Ltd.
                  </p>
                  <h1
                    style={{
                      color: '#fff',
                      fontWeight: 700,
                      fontSize: '1.5rem',
                      lineHeight: 1.35,
                      marginBottom: 10,
                    }}
                  >
                    Transforming Ideas into<br />Intelligent Solutions
                  </h1>
                  <p
                    style={{
                      color: 'rgba(255,255,255,0.85)',
                      fontSize: '12px',
                      maxWidth: 520,
                      lineHeight: 1.7,
                      marginBottom: 16,
                    }}
                  >
                    A forward-thinking technology company specialising in cutting-edge software
                    development, comprehensive training, and strategic consulting services. Established
                    2021, headquartered in Bangalore.
                  </p>
                  <div className="d-flex gap-2 flex-wrap">
                    {[
                      { icon: 'ti-map-pin', label: 'Bangalore (HQ) & Madurai' },
                      { icon: 'ti-calendar', label: 'Founded 2021' },
                      { icon: 'ti-globe', label: 'www.redivac.co.in' },
                    ].map((b) => (
                      <span
                        key={b.label}
                        className="badge d-inline-flex align-items-center gap-1"
                        style={{
                          backgroundColor: 'rgba(255,255,255,0.18)',
                          color: '#fff',
                          fontSize: '11px',
                        }}
                      >
                        <i className={`ti ${b.icon}`} />
                        {b.label}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="col-md-3 d-none d-md-flex justify-content-end">
                  <i
                    className="ti ti-building-skyscraper"
                    style={{ fontSize: '5rem', color: 'rgba(255,255,255,0.2)' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="row g-3 mb-4">
        {[
          { icon: 'ti-rocket',    label: 'Est. 2021',    sub: 'Incorporated',                color: 'primary' },
          { icon: 'ti-map-pin',   label: '2 Offices',    sub: 'Bangalore & Madurai',         color: 'success' },
          { icon: 'ti-briefcase', label: '6 Services',   sub: 'Dev · Analytics · AI · More', color: 'info'    },
          { icon: 'ti-building',  label: '8 Industries', sub: 'Across diverse sectors',      color: 'warning' },
        ].map((s) => (
          <div className="col-6 col-md-3" key={s.label}>
            <div className="card">
              <div className="card-body d-flex align-items-center gap-3 py-3">
                <span className={`avatar avatar-sm bg-${s.color}-lt text-${s.color}`}>
                  <i className={`ti ${s.icon}`} />
                </span>
                <div>
                  <div className="fw-semibold" style={{ fontSize: '13px' }}>{s.label}</div>
                  <div className="text-muted" style={{ fontSize: '10px' }}>{s.sub}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Services */}
      <div className="mb-4">
        <h5 style={{ color: 'var(--tblr-primary)', fontWeight: 600, fontSize: '13px' }} className="mb-3">
          <i className="ti ti-layout-grid me-2" />Our Services
        </h5>
        <div className="row g-3">
          {SERVICES.map((s) => (
            <div className="col-md-4" key={s.title}>
              <div
                className="card h-100"
                style={{ borderLeft: '3px solid var(--tblr-primary)' }}
              >
                <div className="card-body py-3">
                  <div className="d-flex align-items-start gap-3">
                    <span className="avatar bg-primary-lt text-primary flex-shrink-0">
                      <i className={`ti ${s.icon}`} />
                    </span>
                    <div>
                      <p className="fw-semibold mb-1" style={{ fontSize: '12px' }}>
                        {s.title}
                      </p>
                      <p className="text-muted mb-0" style={{ fontSize: '11px', lineHeight: 1.6 }}>
                        {s.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Core Values + Industries side by side */}
      <div className="row g-3 mb-4">
        <div className="col-md-7">
          <div className="card h-100">
            <div className="card-header">
              <h5 className="card-title mb-0" style={{ fontSize: '12px', fontWeight: 600, color: 'var(--tblr-primary)' }}>
                <i className="ti ti-heart me-2" />Core Values
              </h5>
            </div>
            <div className="card-body">
              <div className="row g-3">
                {VALUES.map((v) => (
                  <div className="col-sm-6" key={v.label}>
                    <div className="d-flex align-items-start gap-2">
                      <i className={`ti ${v.icon} text-primary mt-1 flex-shrink-0`} />
                      <div>
                        <div className="fw-semibold" style={{ fontSize: '12px' }}>{v.label}</div>
                        <div className="text-muted" style={{ fontSize: '11px' }}>{v.desc}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-5">
          <div className="card h-100">
            <div className="card-header">
              <h5 className="card-title mb-0" style={{ fontSize: '12px', fontWeight: 600, color: 'var(--tblr-primary)' }}>
                <i className="ti ti-building me-2" />Industry Expertise
              </h5>
            </div>
            <div className="card-body">
              <div className="d-flex flex-wrap gap-2">
                {INDUSTRIES.map((ind) => (
                  <span key={ind} className="badge bg-primary-lt text-primary" style={{ fontSize: '11px' }}>
                    {ind}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose REDIVAC */}
      <div className="card mb-0">
        <div className="card-header">
          <h5 className="card-title mb-0" style={{ fontSize: '12px', fontWeight: 600, color: 'var(--tblr-primary)' }}>
            <i className="ti ti-star me-2" />Why Choose REDIVAC?
          </h5>
        </div>
        <div className="card-body">
          <div className="row g-3">
            {WHY_US.map((w) => (
              <div className="col-md-4" key={w.title}>
                <div className="d-flex align-items-start gap-2">
                  <i className={`ti ${w.icon} text-primary flex-shrink-0 mt-1`} />
                  <div>
                    <div className="fw-semibold" style={{ fontSize: '12px' }}>{w.title}</div>
                    <div className="text-muted" style={{ fontSize: '11px' }}>{w.desc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
