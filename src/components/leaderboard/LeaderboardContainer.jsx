'use client'

import { useEffect, useState, useMemo } from 'react'
import LeaderboardHeader from './LeaderboardHeader'
import LeaderboardFilters from './LeaderboardFilters'
import LeaderboardTable from './LeaderboardTable'
import LeaderboardCard from './LeaderboardCard'
import { getLeaderboard } from '@/services/leaderboardService'

export default function LeaderboardContainer() {

  const [data, setData] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedYear, setSelectedYear] = useState('My Year')
  const [loading, setLoading] = useState(true)

  // Fetch leaderboard whenever year changes
  useEffect(() => {

    async function fetchLeaderboard() {
      try {
        setLoading(true)

        const yearParam =
          selectedYear === 'My Year'
            ? null
            : selectedYear.replace('Year ', '')

        const res = await getLeaderboard(yearParam)
        setData(res)

      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchLeaderboard()

  }, [selectedYear])

  const filteredStudents = useMemo(() => {
    if (!data) return []

    return data.leaderboard.filter(student =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase())
    )

  }, [data, searchTerm])

  if (loading) return <p>Loading leaderboard...</p>
  if (!data) return <p>No leaderboard data</p>

  return (
    <div className="space-y-8">

      <LeaderboardHeader />

      {/* Current Student Card */}
      {data?.currentStudent && (
  <LeaderboardCard
    student={data.currentStudent}
    department={data.department}
  />
)}

      <LeaderboardFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedYear={selectedYear}
        setSelectedYear={setSelectedYear}
        currentYear={data.currentStudent.year}
      />

      <LeaderboardTable
        students={filteredStudents}
        department={data.department}
      />

    </div>
  )
}