interface ProgressBarProps {
  completed: number;
  total: number;
}

export default function ProgressBar({ completed, total }: ProgressBarProps) {
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm font-semibold text-gray-700">Daily Progress</span>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-teal-600">{percentage}</span>
          <span className="text-sm font-medium text-gray-600">%</span>
        </div>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden shadow-sm">
        <div
          className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 h-full rounded-full transition-all duration-700 ease-out shadow-sm"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="text-sm text-gray-600 mt-3 font-medium">
        <span className="text-teal-700 font-semibold">{completed}</span>
        <span className="text-gray-600"> of </span>
        <span className="text-teal-700 font-semibold">{total}</span>
        <span className="text-gray-600"> tasks completed</span>
      </p>
    </div>
  );
}
