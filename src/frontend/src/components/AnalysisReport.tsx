import { AlertTriangle, FileText, Shield } from "lucide-react";
import { motion } from "motion/react";
import type { Scan } from "../types/scan";

interface AnalysisReportProps {
  scan: Scan;
}

export function AnalysisReport({ scan }: AnalysisReportProps) {
  const isDeepfake = scan.result === "deepfake";
  const date = new Date(scan.scannedAt).toLocaleString();

  const findings = isDeepfake
    ? [
        `Media classified as synthetic/manipulated with ${scan.confidenceScore}% confidence.`,
        "Inconsistencies detected in facial geometry and texture mapping.",
        "Statistical analysis indicates presence of generative model artifacts.",
        "Temporal analysis revealed unnatural motion patterns across frames.",
      ]
    : [
        `Media classified as authentic with ${scan.confidenceScore}% confidence.`,
        "No signs of facial manipulation or synthetic generation detected.",
        "Texture and geometry analysis shows natural biological patterns.",
        "Temporal coherence and lighting are consistent throughout the media.",
      ];

  const metadata: [string, string][] = [
    ["File", scan.filename],
    ["Type", scan.mediaType.charAt(0).toUpperCase() + scan.mediaType.slice(1)],
    [
      "Verdict",
      scan.result === "deepfake" ? "Synthetic / Manipulated" : "Authentic",
    ],
    ["Confidence", `${scan.confidenceScore}%`],
    ["Model Accuracy", `${scan.modelAccuracy}%`],
    ["Scanned", date],
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      data-ocid="analysis_report.card"
      className="rounded-xl border p-5"
      style={{ backgroundColor: "#16212C", borderColor: "#243241" }}
    >
      <div className="flex items-center gap-2 mb-5">
        <FileText className="w-4 h-4" style={{ color: "#2F7EF7" }} />
        <h2 className="text-base font-semibold" style={{ color: "#F2F6FA" }}>
          Analysis Report
        </h2>
        <span className="ml-auto text-xs" style={{ color: "#A9B4C0" }}>
          {date}
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            {isDeepfake ? (
              <AlertTriangle className="w-4 h-4" style={{ color: "#E25555" }} />
            ) : (
              <Shield className="w-4 h-4" style={{ color: "#35C46A" }} />
            )}
            <h3 className="text-sm font-semibold" style={{ color: "#F2F6FA" }}>
              Findings
            </h3>
          </div>
          <ul className="space-y-2">
            {findings.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span
                  className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] font-bold"
                  style={{
                    backgroundColor: isDeepfake
                      ? "oklch(0.57 0.19 25 / 0.15)"
                      : "oklch(0.70 0.16 148 / 0.15)",
                    color: isDeepfake ? "#E25555" : "#35C46A",
                  }}
                >
                  •
                </span>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#A9B4C0" }}
                >
                  {f}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3
            className="text-sm font-semibold mb-3"
            style={{ color: "#F2F6FA" }}
          >
            Scan Metadata
          </h3>
          <div className="space-y-2">
            {metadata.map(([key, val]) => (
              <div
                key={key}
                className="flex justify-between items-center py-1.5 border-b"
                style={{ borderColor: "#243241" }}
              >
                <span className="text-xs" style={{ color: "#A9B4C0" }}>
                  {key}
                </span>
                <span
                  className="text-xs font-medium"
                  style={{
                    color:
                      key === "Verdict"
                        ? isDeepfake
                          ? "#E25555"
                          : "#35C46A"
                        : "#F2F6FA",
                  }}
                >
                  {val}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
