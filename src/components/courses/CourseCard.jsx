'use client'

import Link from 'next/link'
import ProgressCircle from './ProgressCircle'

export default function CourseCard({ course }) {

  const badgeStyle =
    course.type === 'Mandatory'
      ? 'bg-blue-100 text-blue-600'
      : 'bg-gray-200 text-gray-600'

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 
                    hover:shadow-md transition-all duration-300 
                    flex flex-col">

      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold leading-tight">
          {course.title}
        </h3>

        <span className={`px-3 py-0.5 text-xs rounded-full font-medium ${badgeStyle}`}>
          {course.type}
        </span>
      </div>

      <p className="text-gray-600 text-sm mb-5">
        {course.description}
      </p>

      <div className="flex items-center gap-4 mt-auto mb-5">
        <ProgressCircle percentage={course.progress} />
        <p className="text-gray-600 text-sm">
          {course.completed}/{course.totalModules} modules
        </p>
      </div>

      {/* Navigation Button using Link */}
      <Link
  href={`/student_courses/${course.id}`}
  className="w-full py-3 rounded-lg bg-blue-600 
             text-white font-medium hover:bg-blue-700 
             transition-all text-sm text-center block">
  Enter Course
</Link>

    </div>
  )
}