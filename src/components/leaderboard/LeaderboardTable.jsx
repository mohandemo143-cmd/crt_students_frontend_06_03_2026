import { Medal } from 'lucide-react'

export default function LeaderboardTable({ students, department }) {

  const getRowStyle = (rank) => {
    switch (rank) {
      case 1:
        return 'bg-yellow-50 animate-pulse'
      case 2:
        return 'bg-gray-100'
      case 3:
        return 'bg-orange-50'
      default:
        return ''
    }
  }

  const getMedalColor = (rank) => {
    switch (rank) {
      case 1:
        return 'text-yellow-500'
      case 2:
        return 'text-gray-400'
      case 3:
        return 'text-orange-500'
      default:
        return 'text-gray-300'
    }
  }

  if (!students || students.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-6 text-center text-gray-500">
        No leaderboard data available
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm">

      <table className="w-full text-left">
        <thead className="bg-gray-50 text-gray-600">
          <tr>
            <th className="p-4">Rank</th>
            <th>Name</th>
            <th>Department</th>
            <th>Year</th>
            <th>Completion</th>
            <th>Score</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr
              key={student.id}
              className={`
                transition-all duration-300
                hover:scale-[1.01]
                hover:bg-blue-50
                ${getRowStyle(student.rank)}
              `}
            >
              {/* Rank + Medal */}
              <td className="p-4 font-semibold">
                <div className="flex items-center gap-2">
                  <Medal
                    size={22}
                    className={`
                      ${getMedalColor(student.rank)}
                      ${student.rank === 1 ? 'animate-bounce' : ''}
                    `}
                  />
                  {student.rank}
                </div>
              </td>

              <td className="font-medium">{student.name}</td>
              <td>{department}</td>
              <td>Year {student.year}</td>
              <td>{student.completionPercentage}%</td>
              <td className="font-semibold text-lg">{student.score}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  )
}