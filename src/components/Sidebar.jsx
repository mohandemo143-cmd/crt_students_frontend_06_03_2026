'use client'

import { GraduationCap, LayoutDashboard, BookOpen, Trophy, ChevronLeft } from 'lucide-react'
import SidebarItem from './layout/SidebarItem'
import UserProfileCard from './layout/UserProfileCard'

export default function Sidebar({ student }) {
  return (
    <aside className="w-64 min-h-screen bg-gradient-to-b from-[#0F172A] to-[#111827] text-white flex flex-col p-5">

      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-2">
          <GraduationCap className="text-blue-500" size={24} />
          <span className="text-lg font-semibold">CRT Platform</span>
        </div>
        
      </div>

      <nav className="flex flex-col gap-2">
        <SidebarItem label="Dashboard" icon={LayoutDashboard} path="/dashboard" />
        <SidebarItem label="My Courses" icon={BookOpen} path="/courses" />
        <SidebarItem label="Leaderboard" icon={Trophy} path="/leaderboard" />
      </nav>

      <UserProfileCard student={student} />
    </aside>
  )
}