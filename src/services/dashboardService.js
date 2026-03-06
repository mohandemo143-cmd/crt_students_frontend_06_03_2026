import { apiRequest } from '@/lib/apiClient'
import { API_ROUTES } from '@/lib/apiRoutes'

export async function getDashboardData() {
  return apiRequest(API_ROUTES.DASHBOARD, {
    method: 'GET',
  })
}