export const API_ROUTES = {
  LOGIN: '/api/auth/login',
  DASHBOARD: '/api/student/dashboard',
  COURSES: '/api/student/courses',
  COURSE_DETAILS: (id) => `/api/student/course/${id}`,
  LEADERBOARD: (year) =>
  year ? `/api/student/leaderboard?year=${year}` 
       : `/api/student/leaderboard`,
  READ_PDF: (courseId, moduleId) =>
  `/api/student/read-pdf?course_id=${courseId}&module_id=${moduleId}`,
  START_TEST: (courseId, moduleId) =>
  `/api/student/start-test?course_id=${courseId}&module_id=${moduleId}`,

  SUBMIT_TEST: (attemptId) =>
  `/api/student/submit-test?attempt_id=${attemptId}`,
  PROFILE: '/api/student/profile',
}