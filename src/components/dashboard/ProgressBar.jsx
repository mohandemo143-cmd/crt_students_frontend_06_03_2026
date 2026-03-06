export default function ProgressBar({ label, percentage }) {
  return (
    <div className="mb-8">
      <div className="flex justify-between mb-2">
        <span className="text-lg font-medium">{label}</span>
        <span className="text-gray-500">{percentage}%</span>
      </div>

      <div className="w-full bg-gray-200 h-3 rounded-full">
        <div
          className="bg-blue-600 h-3 rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}