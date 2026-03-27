import { Toaster } from "@/components/ui/sonner";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";
import { AnalysisReport } from "./components/AnalysisReport";
import { CurrentScanResult } from "./components/CurrentScanResult";
import { RecentScans } from "./components/RecentScans";
import { TopBar } from "./components/TopBar";
import { UploadZone } from "./components/UploadZone";
import { useScanHistory } from "./hooks/useQueries";
import type { Scan } from "./types/scan";

function App() {
  const uploadRef = useRef<HTMLDivElement>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentScan, setCurrentScan] = useState<Scan | null>(null);
  const { scans, submitScan, clearAll } = useScanHistory();

  const handleNewScan = useCallback(() => {
    uploadRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  const handleFile = useCallback(
    async (file: File, dataUrl: string) => {
      const mediaType = file.type.startsWith("video/") ? "video" : "image";
      try {
        const scan = await submitScan(
          file.name,
          mediaType,
          dataUrl,
          (state) => {
            setIsAnalyzing(state === "analyzing");
          },
        );
        setCurrentScan(scan);
        if (scan.result === "deepfake") {
          toast.error(
            `Deepfake detected! Confidence: ${scan.confidenceScore}%`,
          );
        } else {
          toast.success(
            `Authentic media verified. Confidence: ${scan.confidenceScore}%`,
          );
        }
      } catch {
        setIsAnalyzing(false);
        toast.error("Analysis failed. Please try again.");
      }
    },
    [submitScan],
  );

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0B1118" }}>
      <Toaster position="top-right" />
      <TopBar onNewScan={handleNewScan} />

      <main className="max-w-screen-xl mx-auto px-6 py-6 space-y-5">
        {/* Hero card */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="relative overflow-hidden rounded-xl border px-6 py-5"
          style={{ backgroundColor: "#16212C", borderColor: "#243241" }}
        >
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "url('/assets/generated/veriface-scan-bg.dim_1600x900.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="relative">
            <h1 className="text-3xl font-bold" style={{ color: "#F2F6FA" }}>
              Deepfake Detection Dashboard
            </h1>
            <p className="mt-1 text-sm" style={{ color: "#A9B4C0" }}>
              Upload images or videos to instantly analyze for synthetic or
              AI-manipulated content using VeriFace's multi-model detection
              engine.
            </p>
          </div>
        </motion.div>

        {/* Two-column: upload + recent scans */}
        <div className="grid lg:grid-cols-5 gap-5">
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            ref={uploadRef}
            className="lg:col-span-3 rounded-xl border p-5"
            style={{ backgroundColor: "#16212C", borderColor: "#243241" }}
          >
            <h2
              className="text-base font-semibold mb-4"
              style={{ color: "#F2F6FA" }}
            >
              Upload Media for Deepfake Analysis
            </h2>
            <UploadZone onFile={handleFile} isAnalyzing={isAnalyzing} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-2 rounded-xl border p-5"
            style={{ backgroundColor: "#16212C", borderColor: "#243241" }}
          >
            <h2
              className="text-base font-semibold mb-4"
              style={{ color: "#F2F6FA" }}
            >
              Recent Analysis Results
            </h2>
            <RecentScans
              scans={scans}
              onSelect={setCurrentScan}
              onClear={clearAll}
              selectedId={currentScan?.id}
            />
          </motion.div>
        </div>

        {/* Current scan result + report */}
        <AnimatePresence>
          {currentScan && (
            <>
              <CurrentScanResult scan={currentScan} />
              <AnalysisReport scan={currentScan} />
            </>
          )}
        </AnimatePresence>

        {/* Empty state */}
        {!currentScan && !isAnalyzing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            data-ocid="dashboard.empty_state"
            className="rounded-xl border border-dashed flex flex-col items-center justify-center py-16 text-center"
            style={{ borderColor: "#3A4757" }}
          >
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center mb-4"
              style={{ backgroundColor: "oklch(0.57 0.19 258 / 0.1)" }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#2F7EF7"
                strokeWidth="1.5"
                aria-label="No scan"
                role="img"
              >
                <title>No scan results</title>
                <path d="M12 2a5 5 0 1 0 5 5A5 5 0 0 0 12 2zm0 2a3 3 0 1 1-3 3 3 3 0 0 1 3-3zm0 10c-5.33 0-8 2.67-8 4v2h16v-2c0-1.33-2.67-4-8-4z" />
              </svg>
            </div>
            <p className="text-base font-semibold" style={{ color: "#F2F6FA" }}>
              No scan results yet
            </p>
            <p className="text-sm mt-1" style={{ color: "#A9B4C0" }}>
              Upload an image or video above to begin deepfake analysis
            </p>
          </motion.div>
        )}
      </main>

      <footer
        className="mt-10 border-t px-6 py-4"
        style={{ borderColor: "#1F2A36" }}
      >
        <div className="max-w-screen-xl mx-auto flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <div
              className="w-5 h-5 rounded flex items-center justify-center"
              style={{ backgroundColor: "oklch(0.57 0.19 258 / 0.15)" }}
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="#2F7EF7"
                aria-label="VeriFace logo"
                role="img"
              >
                <title>VeriFace</title>
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
              </svg>
            </div>
            <span
              className="text-xs font-semibold"
              style={{ color: "#A9B4C0" }}
            >
              VeriFace
            </span>
            <span className="text-xs" style={{ color: "#3A4757" }}>
              © {new Date().getFullYear()}. Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
                style={{ color: "#2F7EF7" }}
              >
                caffeine.ai
              </a>
            </span>
          </div>
          <div className="flex gap-4">
            {(["Privacy Policy", "Terms", "Status", "Help"] as const).map(
              (link) => (
                <button
                  key={link}
                  type="button"
                  className="text-xs transition-colors hover:opacity-80"
                  style={{ color: "#A9B4C0" }}
                >
                  {link}
                </button>
              ),
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
