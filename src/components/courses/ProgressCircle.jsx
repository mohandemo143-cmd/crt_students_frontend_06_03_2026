export default function ProgressCircle({ percentage }) {

  const radius = 26     // was 30
  const stroke = 5      // was 6
  const normalizedRadius = radius - stroke * 0.5
  const circumference = normalizedRadius * 2 * Math.PI
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  return (
    <div className="relative w-16 h-16">    {/* was w-20 h-20 */}

      <svg
        viewBox="0 0 60 60"
        className="w-full h-full rotate-[-90deg]"
      >
        <circle
          stroke="#E5E7EB"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx="30"
          cy="30"
        />
        <circle
          stroke="#2563EB"
          fill="transparent"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          r={normalizedRadius}
          cx="30"
          cy="30"
          className="transition-all duration-700 ease-out"
        />
      </svg>

      <span className="absolute inset-0 flex items-center justify-center font-semibold text-xs">
        {percentage}%
      </span>

    </div>
  )
}