import { useCallback, useState } from "react";
import { analyzeFile } from "../lib/analysisEngine";
import { addScan, clearHistory, listScans } from "../lib/scanStorage";
import type { Scan } from "../types/scan";

export function useScanHistory() {
  const [scans, setScans] = useState<Scan[]>(() => listScans());

  const refresh = useCallback(() => {
    setScans(listScans());
  }, []);

  const submitScan = useCallback(
    async (
      filename: string,
      mediaType: "image" | "video",
      fileDataUrl: string,
      onProgress: (state: "analyzing" | "done") => void,
    ): Promise<Scan> => {
      onProgress("analyzing");
      const scan = await analyzeFile(filename, mediaType, fileDataUrl);
      addScan(scan);
      setScans(listScans());
      onProgress("done");
      return scan;
    },
    [],
  );

  const clearAll = useCallback(() => {
    clearHistory();
    setScans([]);
  }, []);

  return { scans, refresh, submitScan, clearAll };
}
