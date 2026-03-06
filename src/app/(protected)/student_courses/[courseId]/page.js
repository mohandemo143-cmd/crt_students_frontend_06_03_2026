'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { getCourseDetails } from '@/services/courseService'

export default function CoursePage() {
  const params = useParams()
  const courseId = params?.courseId

  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!courseId) return

    async function fetchCourse() {
      try {
        const data = await getCourseDetails(courseId)
        setCourse(data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchCourse()
  }, [courseId])

  if (loading) return <p>Loading course...</p>
  if (!course) return <p>Course not found.</p>

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">
        {course.title}
      </h1>

      <div className="space-y-4">
        {course.modules.map((module) => (
          <div
            key={module.moduleId}
            className={`bg-white border rounded-xl shadow-sm transition
              ${!module.isUnlocked ? 'opacity-50 pointer-events-none' : ''}
            `}
          >
            <div className="flex justify-between items-center p-5">

              {/* Left Section */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-3">
                  {module.isPassed ? (
                    <span className="text-green-600 font-bold text-lg">✔</span>
                  ) : module.isUnlocked ? (
                    <span className="w-4 h-4 border-2 border-blue-600 rounded-full"></span>
                  ) : (
                    <span className="text-gray-400">🔒</span>
                  )}

                  <h3 className="font-semibold">
                    {module.title}
                  </h3>
                </div>

                {module.isPassed && (
                  <p className="text-green-600 text-sm ml-7">
                     module Passed with Score of {module.moduleScore} 
                  </p>
                )}
              </div>

              {/* Right Section */}
              {module.isUnlocked && (
                <div className="flex gap-3">
                  
                  <Link
                    href={`/student_courses/${courseId}/module/${module.moduleId}/pdf`}
                    className="px-4 py-2 text-sm bg-gray-200 rounded-lg hover:bg-gray-300 transition"
                  >
                    Read PDF
                  </Link>

                  <Link
                    href={`/student_courses/${courseId}/module/${module.moduleId}/test`}
                    className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                  >
                    {module.isPassed ? "Retake Test" : "Take Test"}
                  </Link>

                </div>
              )}

            </div>
          </div>
        ))}
      </div>
    </div>
  )
}