import { useEffect, useRef } from "react";
import type { Scan } from "../types/scan";

interface MediaPreviewProps {
  scan: Scan;
}

export function MediaPreview({ scan }: MediaPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !scan.fileDataUrl || scan.mediaType !== "image")
      return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      ctx.drawImage(img, 0, 0);

      const bw = img.naturalWidth * 0.35;
      const bh = img.naturalHeight * 0.5;
      const bx = img.naturalWidth * 0.32;
      const by = img.naturalHeight * 0.1;

      ctx.strokeStyle = scan.result === "deepfake" ? "#E25555" : "#35C46A";
      ctx.lineWidth = Math.max(2, img.naturalWidth * 0.003);
      ctx.strokeRect(bx, by, bw, bh);

      const cs = Math.max(8, img.naturalWidth * 0.025);
      ctx.lineWidth = Math.max(3, img.naturalWidth * 0.005);
      const corners: [number, number][] = [
        [bx, by],
        [bx + bw, by],
        [bx, by + bh],
        [bx + bw, by + bh],
      ];
      for (const [cx, cy] of corners) {
        ctx.beginPath();
        const dx = cx === bx ? cs : -cs;
        const dy = cy === by ? cs : -cs;
        ctx.moveTo(cx + dx, cy);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx, cy + dy);
        ctx.strokeStyle = scan.result === "deepfake" ? "#E25555" : "#35C46A";
        ctx.stroke();
      }

      const label =
        scan.result === "deepfake" ? "DEEPFAKE DETECTED" : "AUTHENTIC";
      ctx.fillStyle = scan.result === "deepfake" ? "#E25555" : "#35C46A";
      const fontSize = Math.max(10, img.naturalWidth * 0.018);
      ctx.font = `bold ${fontSize}px Inter, sans-serif`;
      ctx.fillText(label, bx, by - 8);
    };
    img.src = scan.fileDataUrl;
  }, [scan]);

  if (!scan.fileDataUrl) {
    return (
      <div
        className="w-full rounded-lg flex items-center justify-center"
        style={{ backgroundColor: "#1B2733", minHeight: 200 }}
      >
        <span className="text-sm" style={{ color: "#A9B4C0" }}>
          No preview available
        </span>
      </div>
    );
  }

  if (scan.mediaType === "video") {
    return (
      <div
        className="relative w-full rounded-lg overflow-hidden"
        style={{ maxHeight: 260 }}
      >
        <video
          src={scan.fileDataUrl}
          className="w-full rounded-lg"
          style={{ maxHeight: 260, objectFit: "cover" }}
          controls
          muted
        />
        <div
          className="absolute inset-0 rounded-lg border-2 pointer-events-none"
          style={{
            borderColor: scan.result === "deepfake" ? "#E25555" : "#35C46A",
          }}
        />
      </div>
    );
  }

  return (
    <div className="relative w-full rounded-lg overflow-hidden">
      <canvas
        ref={canvasRef}
        className="w-full rounded-lg"
        style={{ maxHeight: 260 }}
      />
    </div>
  );
}
