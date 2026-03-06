'use client'

import { useRouter } from 'next/navigation'

export default function StatCard({ title, value, icon, link }) {
  const router = useRouter()

  const handleClick = () => {
    if (link) {
      router.push(link)
    }
  }

  return (
    <div
      onClick={handleClick}
      className={`
        bg-white 
        rounded-2xl 
        p-6 
        flex 
        justify-between 
        items-center 
        shadow-sm
        transition-all 
        duration-200
        hover:shadow-md
        hover:scale-[1.02]
        ${link ? 'cursor-pointer' : ''}
      `}
    >
      <div>
        <p className="text-sm text-gray-500 font-medium">{title}</p>
        <h2 className="text-3xl font-bold mt-2">{value}</h2>
      </div>

      <div className="bg-blue-100 p-4 rounded-xl text-blue-600">
        {icon}
      </div>
    </div>
  )
}