import { FileImage, FileVideo, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { Scan } from "../types/scan";

interface RecentScansProps {
  scans: Scan[];
  onSelect: (scan: Scan) => void;
  onClear: () => void;
  selectedId?: string;
}

function riskLabel(result: string, score: number) {
  if (result === "deepfake") {
    return {
      label: score >= 85 ? "HIGH RISK" : "MEDIUM RISK",
      color: "#E25555",
      bg: "oklch(0.57 0.19 25 / 0.12)",
    };
  }
  return {
    label: "LOW RISK",
    color: "#35C46A",
    bg: "oklch(0.70 0.16 148 / 0.12)",
  };
}

function formatTime(ts: number) {
  const d = new Date(ts);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function RecentScans({
  scans,
  onSelect,
  onClear,
  selectedId,
}: RecentScansProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium" style={{ color: "#A9B4C0" }}>
          {scans.length} scan{scans.length !== 1 ? "s" : ""}
        </span>
        {scans.length > 0 && (
          <button
            type="button"
            data-ocid="scans.clear.delete_button"
            onClick={onClear}
            className="flex items-center gap-1 text-xs transition-colors hover:opacity-80"
            style={{ color: "#E25555" }}
          >
            <Trash2 className="w-3 h-3" />
            Clear all
          </button>
        )}
      </div>

      {scans.length === 0 ? (
        <div
          data-ocid="scans.empty_state"
          className="flex-1 flex flex-col items-center justify-center text-center py-8 rounded-xl border"
          style={{ borderColor: "#243241" }}
        >
          <FileImage className="w-8 h-8 mb-2" style={{ color: "#3A4757" }} />
          <p className="text-sm" style={{ color: "#A9B4C0" }}>
            No scans yet
          </p>
          <p className="text-xs mt-1" style={{ color: "#3A4757" }}>
            Upload a file to start detection
          </p>
        </div>
      ) : (
        <ul
          className="flex flex-col gap-2 overflow-y-auto"
          style={{ maxHeight: 340 }}
        >
          <AnimatePresence initial={false}>
            {scans.map((scan, i) => {
              const risk = riskLabel(scan.result, scan.confidenceScore);
              const isSelected = scan.id === selectedId;
              return (
                <motion.li
                  key={scan.id}
                  data-ocid={`scans.item.${i + 1}`}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <button
                    type="button"
                    onClick={() => onSelect(scan)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 text-left"
                    style={{
                      backgroundColor: isSelected
                        ? "oklch(0.57 0.19 258 / 0.12)"
                        : "#1B2733",
                      border: `1px solid ${isSelected ? "#2F7EF7" : "#243241"}`,
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-md flex items-center justify-center flex-shrink-0 overflow-hidden"
                      style={{ backgroundColor: "#243241" }}
                    >
                      {scan.fileDataUrl ? (
                        scan.mediaType === "image" ? (
                          <img
                            src={scan.fileDataUrl}
                            alt={scan.filename}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <FileVideo
                            className="w-5 h-5"
                            style={{ color: "#A9B4C0" }}
                          />
                        )
                      ) : scan.mediaType === "image" ? (
                        <FileImage
                          className="w-5 h-5"
                          style={{ color: "#A9B4C0" }}
                        />
                      ) : (
                        <FileVideo
                          className="w-5 h-5"
                          style={{ color: "#A9B4C0" }}
                        />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p
                        className="text-xs font-medium truncate"
                        style={{ color: "#F2F6FA" }}
                      >
                        {scan.filename}
                      </p>
                      <p
                        className="text-xs mt-0.5"
                        style={{ color: "#A9B4C0" }}
                      >
                        {scan.mediaType} · {formatTime(scan.scannedAt)}
                      </p>
                    </div>

                    <span
                      className="text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0"
                      style={{ color: risk.color, backgroundColor: risk.bg }}
                    >
                      {risk.label}
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}
