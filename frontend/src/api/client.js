const BASE = '/api'

const getToken = () => localStorage.getItem('token')

const request = async (method, path, body, isFormData = false) => {
  const headers = {}
  const token = getToken()
  if (token) headers['Authorization'] = `Bearer ${token}`
  if (!isFormData) headers['Content-Type'] = 'application/json'

  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: isFormData ? body : body ? JSON.stringify(body) : undefined
  })

  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Request failed')
  return data
}

export const api = {
  post:       (path, body)         => request('POST',   path, body),
  get:        (path)               => request('GET',    path),
  postForm:   (path, formData)     => request('POST',   path, formData, true),
}