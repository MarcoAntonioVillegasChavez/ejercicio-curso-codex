const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ?? ''
const SESSION_STORAGE_KEY = 'user-registration-session'

export function getStoredSession() {
  const rawValue = window.localStorage.getItem(SESSION_STORAGE_KEY)

  if (!rawValue) {
    return null
  }

  try {
    const session = JSON.parse(rawValue)

    if (!session.accessToken || !session.accessTokenExpiresAtUtc) {
      window.localStorage.removeItem(SESSION_STORAGE_KEY)
      return null
    }

    if (new Date(session.accessTokenExpiresAtUtc).getTime() <= Date.now()) {
      window.localStorage.removeItem(SESSION_STORAGE_KEY)
      return null
    }

    return session
  } catch {
    window.localStorage.removeItem(SESSION_STORAGE_KEY)
    return null
  }
}

export function persistSession(session) {
  window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session))
}

export function clearStoredSession() {
  window.localStorage.removeItem(SESSION_STORAGE_KEY)
}

async function request(path, options = {}) {
  let response
  const session = getStoredSession()

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(session?.accessToken ? { Authorization: `Bearer ${session.accessToken}` } : {}),
        ...(options.headers ?? {}),
      },
      ...options,
    })
  } catch {
    throw new Error(
      'No fue posible conectar con la API. Verifica que el backend .NET este ejecutandose en http://localhost:5276.',
    )
  }

  if (response.status === 204) {
    return null
  }

  const data = await response.json().catch(() => null)

  if (response.status === 401) {
    clearStoredSession()
    throw new Error('Tu sesion ya no es valida. Inicia sesion nuevamente.')
  }

  if (!response.ok) {
    throw new Error(data?.detail ?? 'Error inesperado al comunicarse con la API.')
  }

  return data
}

export function registerUser(payload) {
  return request('/api/users/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function requestPasswordRecovery(payload) {
  return request('/api/users/recover-password', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function loginUser(payload) {
  return request('/api/users/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function getUsers() {
  return request('/api/users')
}

export function createUser(payload) {
  return request('/api/users', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateUser(id, payload) {
  return request(`/api/users/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export function deleteUser(id) {
  return request(`/api/users/${id}`, {
    method: 'DELETE',
  })
}

export function getClients() {
  return request('/api/clients')
}

export function createClient(payload) {
  return request('/api/clients', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateClient(id, payload) {
  return request(`/api/clients/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export function deleteClient(id) {
  return request(`/api/clients/${id}`, {
    method: 'DELETE',
  })
}

export function getSuppliers() {
  return request('/api/suppliers')
}

export function createSupplier(payload) {
  return request('/api/suppliers', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateSupplier(id, payload) {
  return request(`/api/suppliers/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export function deleteSupplier(id) {
  return request(`/api/suppliers/${id}`, {
    method: 'DELETE',
  })
}
