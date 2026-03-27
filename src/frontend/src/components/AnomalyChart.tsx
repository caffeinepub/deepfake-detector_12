interface AnomalyChartProps {
  isDeepfake: boolean;
  confidenceScore: number;
}

export function AnomalyChart({
  isDeepfake,
  confidenceScore,
}: AnomalyChartProps) {
  const baseHeights = [18, 22, 15, 25, 12, 20, 16, 30, 14, 19, 17, 24, 13, 21];
  const spikeIndex = isDeepfake ? 7 : -1;
  const spikeHeight = isDeepfake
    ? Math.round(28 + (confidenceScore / 100) * 32)
    : 0;

  return (
    <div className="w-full">
      <div className="flex items-end gap-1 h-16">
        {baseHeights.map((h, i) => {
          const isSpike = i === spikeIndex;
          const height = isSpike ? spikeHeight : h;
          const color = isSpike
            ? "#E25555"
            : isDeepfake
              ? "oklch(0.57 0.19 258 / 0.4)"
              : "oklch(0.70 0.16 148 / 0.5)";
          return (
            <div
              // biome-ignore lint/suspicious/noArrayIndexKey: static array, index is stable
              key={i}
              className="flex-1 rounded-sm transition-all duration-500"
              style={{ height: `${height}px`, backgroundColor: color }}
            />
          );
        })}
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-[10px]" style={{ color: "#3A4757" }}>
          0s
        </span>
        <span className="text-[10px]" style={{ color: "#3A4757" }}>
          Timeline
        </span>
        <span className="text-[10px]" style={{ color: "#3A4757" }}>
          End
        </span>
      </div>
    </div>
  );
}
