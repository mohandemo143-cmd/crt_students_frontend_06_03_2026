'use client'

import { useEffect, useState } from 'react'
import { getDashboardData } from '@/services/dashboardService'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'

export default function DashboardLayout({ children }) {

  const [data, setData] = useState(null)

  useEffect(() => {
    async function fetchData() {
      try {

        const cached = localStorage.getItem('dashboardData')

        if (cached) {
          setData(JSON.parse(cached))
        }

        const res = await getDashboardData()

        localStorage.setItem('dashboardData', JSON.stringify(res))

        setData(res)

      } catch (err) {
        console.error(err)
      }
    }

    fetchData()
  }, [])

  return (
    <div className="flex h-screen bg-gray-50">

      {/* Sidebar */}
      <Sidebar student={data?.student} />

      <div className="flex-1 flex flex-col">

        {/* Header */}
        <Header student={data?.student} />

        <main className="flex-1 overflow-auto p-6 pt-16">
          {children}
        </main>

      </div>

    </div>
  )
}