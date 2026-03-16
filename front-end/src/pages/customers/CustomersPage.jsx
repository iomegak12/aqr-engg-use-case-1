import { useState } from 'react'
import PageHeader from '../../components/ui/PageHeader'
import CustomerList from './CustomerList'
import CustomerRegister from './CustomerRegister'
import CustomerSearch from './CustomerSearch'

const TABS = [
  { id: 'list',     label: 'Customer List', icon: 'ti-list' },
  { id: 'register', label: 'Register',      icon: 'ti-user-plus' },
  { id: 'search',   label: 'Search',        icon: 'ti-search' },
]

export default function CustomersPage() {
  const [activeTab, setActiveTab]   = useState('list')
  const [listRefreshKey, setListRefreshKey] = useState(0)

  const handleRegistered = () => {
    setListRefreshKey((k) => k + 1)
    setActiveTab('list')
  }

  return (
    <div>
      <PageHeader title="Customers" subtitle="View, register, and search customer records" />

      <div className="card">
        <div className="card-header p-0">
          <ul className="nav nav-tabs card-header-tabs px-3">
            {TABS.map((tab) => (
              <li key={tab.id} className="nav-item">
                <button
                  className={`nav-link d-flex align-items-center gap-1 ${
                    activeTab === tab.id ? 'active' : ''
                  }`}
                  onClick={() => setActiveTab(tab.id)}
                  style={{ fontSize: '12px' }}
                >
                  <i className={`ti ${tab.icon}`} style={{ fontSize: '0.95rem' }} />
                  {tab.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="card-body pt-3">
          {activeTab === 'list' && (
            <CustomerList key={listRefreshKey} />
          )}
          {activeTab === 'register' && (
            <CustomerRegister onRegistered={handleRegistered} />
          )}
          {activeTab === 'search' && <CustomerSearch />}
        </div>
      </div>
    </div>
  )
}
