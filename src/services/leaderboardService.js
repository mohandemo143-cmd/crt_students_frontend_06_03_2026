import { apiRequest } from '@/lib/apiClient'
import { API_ROUTES } from '@/lib/apiRoutes'

export async function getLeaderboard(year = null) {
  return apiRequest(API_ROUTES.LEADERBOARD(year), {
    method: 'GET',
  })
}