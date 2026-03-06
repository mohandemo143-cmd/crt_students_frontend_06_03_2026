'use client'

import { useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'

export default function Header({ student }) {
  const router = useRouter()

  return (
    <header className="fixed top-0 left-64 right-0 h-15 bg-white shadow-sm border-b flex items-center justify-between px-6 z-40">
      
      {/* Left Section */}
      <div className="flex items-center gap-4">

        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="p-2 rounded-lg hover:bg-gray-100 transition"
        >
          <ArrowLeft size={20} />
        </button>

        <div className="text-sm text-gray-600 font-medium">
          {student
            ? `${student.college} · ${student.department} · Year ${student.year}`
            : "Loading..."}
        </div>
      </div>

      {/* Right Section */}
      <div className="text-sm font-semibold text-gray-800">
        {student ? `Welcome, ${student.name}` : "Welcome"}
      </div>

    </header>
  )
}