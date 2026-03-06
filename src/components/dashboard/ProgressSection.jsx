'use client'

import { useEffect, useState } from 'react'
import { getDashboardData } from '@/services/dashboardService'
import ProgressBar from './ProgressBar'

export default function ProgressSection() {
  const [data, setData] = useState(null)

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await getDashboardData()
        setData(res)
      } catch (err) {
        console.error(err)
      }
    }

    fetchData()
  }, [])

  if (!data) {
    return (
      <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
        <p>Loading course progress...</p>
      </div>
    )
  }

  return (
    <div
      className="
        bg-gray-50 
        rounded-xl 
        p-5 
        transition-all 
        duration-200 
        hover:shadow-md 
        hover:scale-[1.02]
        hover:bg-white
        border border-gray-100
      "
    >
      <h2 className="text-xl font-semibold mb-8">
        Course Progress
      </h2>

      <div className="space-y-6">
        {data.courseProgress.map((course) => (
          <div key={course.courseId}>
            <ProgressBar
              label={`${course.courseName} 
                (${course.completedModules}/${course.totalModules} Modules)`
              }
              percentage={course.progress}
            />
          </div>
        ))}
      </div>
    </div>
  )
}