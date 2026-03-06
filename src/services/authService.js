import { apiRequest } from '@/lib/apiClient'
import { API_ROUTES } from '@/lib/apiRoutes'

export async function loginUser(email, password) {
  const data = await apiRequest(API_ROUTES.LOGIN, {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })

  // Save token
  localStorage.setItem('token', data.access_token)

  // Save cookie for middleware
  document.cookie = `token=${data.access_token}; path=/; max-age=86400; samesite=lax`

  return data
}