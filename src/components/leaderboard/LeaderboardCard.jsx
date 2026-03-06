export default function LeaderboardCard({ student, department }) {

  if (!student) return null   // ✅ Prevent crash

  return (
    <div className="bg-white rounded-2xl p-6 flex justify-between items-center shadow-sm">

      <div className="flex items-center gap-6">
        <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xl">
          #{student.rank}
        </div>

        <div>
          <h2 className="text-xl font-semibold">{student.name}</h2>
          <p className="text-gray-500">
            {department} · Year {student.year}
          </p>
        </div>
      </div>

      <div className="text-right">
        <h2 className="text-3xl font-bold">{student.score}</h2>
        <p className="text-gray-500 text-sm">
          Rank {student.rank} / {student.totalStudentsInHisYear}
        </p>
      </div>

    </div>
  )
}