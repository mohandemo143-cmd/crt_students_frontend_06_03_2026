'use client'

import { useEffect, useState } from 'react'
import { getDashboardData } from '@/services/dashboardService'
import StatCard from './StatCard'
import { BookOpen, TrendingUp, Award, Target } from 'lucide-react'

export default function StatsSection() {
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

  if (!data) return <p>Loading...</p>

  const stats = [
    {
      title: 'TOTAL COURSES',
      value: data.stats.totalCourses,
      icon: <BookOpen size={22} />,
      link: '/courses',
    },
    {
      title: 'COMPLETION',
      value: `${data.stats.completionPercentage}%`,
      icon: <TrendingUp size={22} />,
    },
    {
      title: 'AVG SCORE',
      value: data.stats.averageScore,
      icon: <Award size={22} />,
    },
    {
      title: 'Rank',
      value: `${data.stats.rank}`,
      icon: <Target size={22} />,
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  )
}