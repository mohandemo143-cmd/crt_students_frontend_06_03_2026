import { apiRequest } from '@/lib/apiClient'
import { API_ROUTES } from '@/lib/apiRoutes'

export async function getStudentProfile() {
  return apiRequest(API_ROUTES.PROFILE, {
    method: 'GET',
  })
}