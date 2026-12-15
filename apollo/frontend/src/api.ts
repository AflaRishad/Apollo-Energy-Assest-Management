const configuredApiUrl = (import.meta.env.VITE_API_URL as string | undefined)?.trim()
const API_URL = configuredApiUrl
  ? configuredApiUrl.replace(/\/$/, '')
  : (window.location.hostname === 'localhost' ? 'http://localhost:8000/api' : '/api')
export class ApiError extends Error {
  status: number
  errors?: Record<string, string[]>
  constructor(message: string, status: number, errors?: Record<string, string[]>) {
    super(message)
    this.status = status
    this.errors = errors
  }
}
async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem('token')
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  if (res.status === 204) return undefined as T
  const data = await res.json().catch(() => null)
  if (!res.ok) {
    if (res.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
    const message = data?.message
      || (res.status === 404 ? 'API endpoint not found' : null)
      || (res.status === 405 ? 'API method not allowed. Check VITE_API_URL.' : null)
      || 'Unable to reach the API. Check VITE_API_URL and deployment logs.'
    throw new ApiError(message, res.status, data?.errors)
  }
  return data as T
}
export const api = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: 'POST', body: body ? JSON.stringify(body) : undefined }),
  put: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: 'PUT', body: body ? JSON.stringify(body) : undefined }),
  patch: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: 'PATCH', body: body ? JSON.stringify(body) : undefined }),
  del: <T>(path: string) => request<T>(path, { method: 'DELETE' }),
}
