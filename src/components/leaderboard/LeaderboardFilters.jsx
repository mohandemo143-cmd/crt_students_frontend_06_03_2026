'use client'

import { Search, ChevronDown, Check } from 'lucide-react'
import { useState, useMemo } from 'react'

export default function LeaderboardFilters({
  searchTerm,
  setSearchTerm,
  selectedYear,
  setSelectedYear,
  currentYear,
}) {

  const [open, setOpen] = useState(false)

  const years = useMemo(() => {

    const allYears = ['Year 1', 'Year 2', 'Year 3', 'Year 4']

    const filtered = allYears.filter(
      year => year !== `Year ${currentYear}`
    )

    return ['My Year', ...filtered]

  }, [currentYear])

  return (
    <div className="flex gap-4 relative">

      <div className="flex-1 relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input
          type="text"
          placeholder="Search student..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="relative w-48">
        <button
          onClick={() => setOpen(!open)}
          className="w-full rounded-xl py-3 px-4 flex justify-between items-center bg-white border"
        >
          {selectedYear}
          <ChevronDown size={18} />
        </button>

        {open && (
          <div className="absolute right-0 mt-2 w-full bg-white border rounded-xl shadow-lg z-20">
            {years.map((year) => (
              <div
                key={year}
                onClick={() => {
                  setSelectedYear(year)
                  setOpen(false)
                }}
                className="px-4 py-3 hover:bg-gray-100 flex justify-between items-center cursor-pointer"
              >
                {year}
                {selectedYear === year && <Check size={16} />}
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  )
}