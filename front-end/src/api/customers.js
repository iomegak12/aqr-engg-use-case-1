import { request } from './client.js'

/** GET /api/v1/customers — active customers only */
export const getAllCustomers = () =>
  request('/api/v1/customers')

/** GET /api/v1/customers/{id} — single customer (active or archived) */
export const getCustomerById = (id) =>
  request(`/api/v1/customers/${id}`)

/** POST /api/v1/customers — register a new customer */
export const registerCustomer = (data) =>
  request('/api/v1/customers', {
    method: 'POST',
    body: JSON.stringify(data),
  })

/**
 * GET /api/v1/customers/search
 * @param {Object} params — at least one of: { name, address, email }
 */
export const searchCustomers = (params) => {
  const qs = new URLSearchParams(params).toString()
  return request(`/api/v1/customers/search?${qs}`)
}

/** PATCH /api/v1/customers/{id}/archive — soft delete */
export const archiveCustomer = (id) =>
  request(`/api/v1/customers/${id}/archive`, { method: 'PATCH' })
