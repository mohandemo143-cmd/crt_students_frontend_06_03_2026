'use client'

import StatsSection from '@/components/dashboard/StatsSection'
import ProgressSection from '@/components/dashboard/ProgressSection'

export default function DashboardPage() {
  return (
    <div className="space-y-10 mt-8 px-6">
      <h1 className="text-3xl font-bold">Student Dashboard</h1>

      <StatsSection />
      <ProgressSection />
    </div>
  )
}