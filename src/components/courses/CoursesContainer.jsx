'use client'

import { useEffect, useState } from 'react'
import { getStudentCourses } from '@/services/courseService'
import CourseCard from './CourseCard'

export default function CoursesContainer() {
  const [courses, setCourses] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchCourses() {
      try {
        const data = await getStudentCourses()
        setCourses(data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchCourses()
  }, [])

  if (loading) {
    return <p className="text-lg">Loading courses...</p>
  }

  if (!courses || courses.length === 0) {
    return <p>No courses found.</p>
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">My Courses</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <CourseCard
            key={course.courseId}
            course={{
              id: course.courseId,
              title: course.title,
              description: course.description,
              type: course.isMandatory ? 'Mandatory' : 'Optional',
              progress: course.progress,
              completed: course.completedModules,
              totalModules: course.totalModules,
              averageScore: course.averageScore,
            }}
          />
        ))}
      </div>
    </div>
  )
}