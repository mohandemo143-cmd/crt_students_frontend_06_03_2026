import { Trophy } from 'lucide-react'
import LeaderboardCard from './LeaderboardCard'

export default function LeaderboardHeader() {
  return (
    <div className="space-y-6">

      {/* Page Title */}
      <div className="flex items-center gap-3">
        <Trophy className="text-yellow-500" size={28} />
        <h1 className="text-3xl font-bold">Leaderboard</h1>
      </div>

      {/* Top User Card */}
      <LeaderboardCard />

    </div>
  )
}