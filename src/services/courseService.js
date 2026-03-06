import { apiRequest } from '@/lib/apiClient'
import { API_ROUTES } from '@/lib/apiRoutes'

export async function getStudentCourses() {
  return apiRequest(API_ROUTES.COURSES, {
    method: 'GET',
  })
}

export async function getCourseDetails(courseId) {
  return apiRequest(API_ROUTES.COURSE_DETAILS(courseId), {
    method: 'GET',
  })
}

export async function getModulePdf(courseId, moduleId) {
  return apiRequest(
    API_ROUTES.READ_PDF(courseId, moduleId),
    { method: 'GET' }
  )
}

export async function startTest(courseId, moduleId) {
  return apiRequest(
    API_ROUTES.START_TEST(courseId, moduleId),
    { method: 'POST' }
  )
}

export async function submitTest(attemptId, answers) {
  return apiRequest(
    API_ROUTES.SUBMIT_TEST(attemptId),
    {
      method: 'POST',
      body: JSON.stringify(answers),
    }
  )
}