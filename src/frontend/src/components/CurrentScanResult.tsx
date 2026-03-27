import { Activity, AlertTriangle, CheckCircle2, Target } from "lucide-react";
import { motion } from "motion/react";
import type { Scan } from "../types/scan";
import { AnomalyChart } from "./AnomalyChart";
import { MediaPreview } from "./MediaPreview";

interface CurrentScanResultProps {
  scan: Scan;
}

export function CurrentScanResult({ scan }: CurrentScanResultProps) {
  const isDeepfake = scan.result === "deepfake";
  const statusColor = isDeepfake ? "#E25555" : "#35C46A";
  const statusBg = isDeepfake
    ? "oklch(0.57 0.19 25 / 0.1)"
    : "oklch(0.70 0.16 148 / 0.1)";
  const StatusIcon = isDeepfake ? AlertTriangle : CheckCircle2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      data-ocid="scan_result.card"
      className="rounded-xl border p-5"
      style={{ backgroundColor: "#16212C", borderColor: "#243241" }}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold" style={{ color: "#F2F6FA" }}>
          Current Scan Result
        </h2>
        <span
          className="flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full"
          style={{ color: statusColor, backgroundColor: statusBg }}
        >
          <StatusIcon className="w-3.5 h-3.5" />
          {isDeepfake ? "DEEPFAKE DETECTED" : "AUTHENTIC MEDIA"}
        </span>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Left: preview */}
        <div className="space-y-3">
          <MediaPreview scan={scan} />
          <div className="flex gap-2 overflow-x-auto">
            {([0, 1, 2, 3, 4] as const).map((i) => (
              <div
                key={i}
                className="w-14 h-10 rounded flex-shrink-0 overflow-hidden"
                style={{
                  backgroundColor: "#1B2733",
                  border: `1px solid ${i === 0 ? "#2F7EF7" : "#243241"}`,
                }}
              >
                {scan.mediaType === "image" && scan.fileDataUrl && i === 0 ? (
                  <img
                    src={scan.fileDataUrl}
                    alt="thumb"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-[9px]" style={{ color: "#3A4757" }}>
                      F{i + 1}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right: analysis */}
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div
              className="rounded-lg p-3"
              style={{
                backgroundColor: "#1B2733",
                border: "1px solid #243241",
              }}
            >
              <p className="text-xs" style={{ color: "#A9B4C0" }}>
                Deepfake Confidence
              </p>
              <p
                className="text-2xl font-bold mt-1"
                style={{ color: isDeepfake ? "#E25555" : "#35C46A" }}
                data-ocid="scan_result.confidence.card"
              >
                {scan.confidenceScore}%
              </p>
            </div>
            <div
              className="rounded-lg p-3"
              style={{
                backgroundColor: "#1B2733",
                border: "1px solid #243241",
              }}
            >
              <p className="text-xs" style={{ color: "#A9B4C0" }}>
                Model Accuracy
              </p>
              <p
                className="text-2xl font-bold mt-1"
                style={{ color: "#2F7EF7" }}
                data-ocid="scan_result.accuracy.card"
              >
                {scan.modelAccuracy}%
              </p>
            </div>
          </div>

          <div
            className="rounded-lg p-3"
            style={{ backgroundColor: "#1B2733", border: "1px solid #243241" }}
          >
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-3.5 h-3.5" style={{ color: "#A9B4C0" }} />
              <p className="text-xs font-medium" style={{ color: "#A9B4C0" }}>
                Anomaly Timeline
              </p>
            </div>
            <AnomalyChart
              isDeepfake={isDeepfake}
              confidenceScore={scan.confidenceScore}
            />
          </div>

          <div
            className="rounded-lg p-3"
            style={{ backgroundColor: "#1B2733", border: "1px solid #243241" }}
          >
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-3.5 h-3.5" style={{ color: "#A9B4C0" }} />
              <p className="text-xs font-medium" style={{ color: "#A9B4C0" }}>
                Detection Points
              </p>
            </div>
            <ul className="space-y-1.5">
              {scan.detectionPoints.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span
                    className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                    style={{ backgroundColor: statusColor }}
                  />
                  <span className="text-xs" style={{ color: "#F2F6FA" }}>
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
