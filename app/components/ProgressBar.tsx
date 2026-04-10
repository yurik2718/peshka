'use client';

interface ProgressBarProps {
  value: number;
  maxValue?: number;
}

export default function ProgressBar({ value, maxValue = 5 }: ProgressBarProps) {
  return (
    <div className="w-full bg-gray-200 rounded-full h-2">
      <div
        className="bg-amber-500 h-2 rounded-full transition-all"
        style={{ width: `${(value / maxValue) * 100}%` }}
      ></div>
    </div>
  );
}
