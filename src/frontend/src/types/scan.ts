export type ScanResult = "deepfake" | "real";

export interface Scan {
  id: string;
  filename: string;
  mediaType: "image" | "video";
  result: ScanResult;
  confidenceScore: number;
  detectionPoints: string[];
  modelAccuracy: number;
  scannedAt: number;
  fileDataUrl?: string;
}
