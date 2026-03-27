import type { Scan, ScanResult } from "../types/scan";

const DEEPFAKE_POINTS = [
  "Facial inconsistencies detected",
  "Lip-sync mismatch",
  "Unnatural blinking patterns",
  "Skin texture anomalies",
  "Hair boundary artifacts",
  "Eye reflection inconsistency",
  "Temporal flickering detected",
  "GAN fingerprint detected",
];

const REAL_POINTS = [
  "No facial manipulation detected",
  "Natural blinking pattern",
  "Consistent skin texture",
  "No temporal artifacts",
];

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

export async function analyzeFile(
  filename: string,
  mediaType: "image" | "video",
  fileDataUrl: string,
): Promise<Scan> {
  // simulate 2-3 second analysis
  await new Promise((res) => setTimeout(res, rand(2000, 3000)));

  const isDeepfake = Math.random() < 0.4;
  const result: ScanResult = isDeepfake ? "deepfake" : "real";
  const confidenceScore = isDeepfake ? rand(70, 99) : rand(80, 99);
  const modelAccuracy = rand(91, 97);
  const detectionPoints = isDeepfake
    ? shuffle(DEEPFAKE_POINTS).slice(0, rand(3, 5))
    : REAL_POINTS;

  return {
    id: crypto.randomUUID(),
    filename,
    mediaType,
    result,
    confidenceScore,
    detectionPoints,
    modelAccuracy,
    scannedAt: Date.now(),
    fileDataUrl,
  };
}
