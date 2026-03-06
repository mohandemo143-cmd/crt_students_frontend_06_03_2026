'use client'

import { useRouter, usePathname } from 'next/navigation'

export default function SidebarItem({ label, icon: Icon, path }) {
  const router = useRouter()
  const pathname = usePathname()

  const isActive = pathname === path

  return (
    <button
      onClick={() => router.push(path)}
      className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all duration-200
        ${
          isActive
            ? 'bg-blue-600 text-white'
            : 'text-gray-400 hover:bg-white/5 hover:text-white'
        }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  )
}