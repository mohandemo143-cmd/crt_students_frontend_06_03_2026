'use client'

import { useState } from 'react'
import { LogOut, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { getStudentProfile } from '@/services/profileService'

export default function UserProfileCard({ student }) {
  const router = useRouter()

  const [open, setOpen] = useState(false)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(false)

  const logout = () => {
    localStorage.removeItem('token')
    document.cookie =
      'token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;'
    router.replace('/login')
  }

  const openProfile = async () => {
    setOpen(true)

    if (!profile) {
      try {
        setLoading(true)
        const data = await getStudentProfile()
        setProfile(data)
      } catch (err) {
        console.error('Profile fetch error:', err)
      } finally {
        setLoading(false)
      }
    }
  }

  if (!student) return null

  const firstLetter =
    student.name?.charAt(0)?.toUpperCase() || 'S'

  return (
    <>
      {/* Profile Card */}
      <div className="mt-auto pt-6 border-t border-white/10">
        <div
          onClick={openProfile}
          className="flex items-center gap-3 mb-4 cursor-pointer hover:bg-white/10 p-2 rounded-lg transition"
        >
          <div className="w-10 h-10 rounded-full bg-blue-700 flex items-center justify-center text-white font-semibold">
            {firstLetter}
          </div>
          <div>
            <p className="text-white font-medium">
              {student.name}
            </p>
            <p className="text-sm text-gray-400">
              {student.email}
            </p>
          </div>
        </div>

        <button
          onClick={logout}
          className="flex items-center gap-2 text-gray-400 hover:text-red-400 transition"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>

      {/* Modal */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 transition-opacity duration-300"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-xl rounded-2xl p-8 relative shadow-xl animate-fadeIn"
          >
            {/* Close Button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-black transition"
            >
              <X size={20} />
            </button>

            <h2 className="text-lg font-semibold text-gray-900">
              Student Profile
            </h2>

            {/* Loading State */}
            {loading && (
              <div className="text-center py-10">
                Loading profile...
              </div>
            )}

            {/* Profile Content */}
            {!loading && profile && (
  <div className="space-y-6 text-sm text-gray-800">

    <div className="flex items-center gap-4">
      <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xl">
        {profile.fullName?.charAt(0)?.toUpperCase()}
      </div>
      <div>
        <p className="text-lg font-semibold text-gray-900">
          {profile.fullName}
        </p>
        <p className="text-gray-600">
          {profile.email}
        </p>
      </div>
    </div>

    <div className="grid grid-cols-2 gap-6">

      <div>
        <p className="text-gray-500">Phone</p>
        <p className="font-medium text-gray-900">
          {profile.phoneNumber || '-'}
        </p>
      </div>

      <div>
        <p className="text-gray-500">Roll Number</p>
        <p className="font-medium text-gray-900">
          {profile.rollNumber}
        </p>
      </div>

      <div>
        <p className="text-gray-500">College</p>
        <p className="font-medium text-gray-900">
          {profile.collegeName}
        </p>
      </div>

      <div>
        <p className="text-gray-500">Department</p>
        <p className="font-medium text-gray-900">
          {profile.departmentName}
        </p>
      </div>

      <div>
        <p className="text-gray-500">Year</p>
        <p className="font-medium text-gray-900">
          Year {profile.year}
        </p>
      </div>

      <div>
        <p className="text-gray-500">Address</p>
        <p className="font-medium text-gray-900">
          {profile.address || '-'}
        </p>
      </div>

    </div>

  </div>
)}

          </div>
        </div>
      )}
    </>
  )
}