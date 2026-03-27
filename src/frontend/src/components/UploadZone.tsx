import { FileImage, FileVideo, Loader2, Upload } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useRef, useState } from "react";

interface UploadZoneProps {
  onFile: (file: File, dataUrl: string) => void;
  isAnalyzing: boolean;
}

const ACCEPTED = [
  ".jpg",
  ".jpeg",
  ".png",
  ".gif",
  ".webp",
  ".mp4",
  ".mov",
  ".avi",
  ".webm",
];
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/gif", "image/webp"];

export function UploadZone({ onFile, isAnalyzing }: UploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback(
    (file: File) => {
      setError(null);
      const isImage = IMAGE_TYPES.includes(file.type);
      const isVideo = file.type.startsWith("video/");
      if (!isImage && !isVideo) {
        setError("Unsupported file type. Please upload an image or video.");
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          onFile(file, e.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    },
    [onFile],
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  return (
    <div className="flex flex-col h-full">
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED.join(",")}
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
          e.target.value = "";
        }}
        data-ocid="upload.input"
      />

      <button
        data-ocid="upload.dropzone"
        type="button"
        disabled={isAnalyzing}
        onClick={() => !isAnalyzing && inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className="flex-1 flex flex-col items-center justify-center rounded-xl border-2 border-dashed transition-all duration-200 min-h-[220px] cursor-pointer disabled:cursor-not-allowed"
        style={{
          borderColor: dragging ? "#2F7EF7" : "#3A4757",
          backgroundColor: dragging
            ? "oklch(0.57 0.19 258 / 0.05)"
            : "transparent",
        }}
      >
        <AnimatePresence mode="wait">
          {isAnalyzing ? (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center gap-4"
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "oklch(0.57 0.19 258 / 0.15)" }}
              >
                <Loader2
                  className="w-8 h-8 animate-spin"
                  style={{ color: "#2F7EF7" }}
                />
              </div>
              <div className="text-center">
                <p
                  className="text-sm font-semibold"
                  style={{ color: "#F2F6FA" }}
                >
                  Analyzing media...
                </p>
                <p className="text-xs mt-1" style={{ color: "#A9B4C0" }}>
                  Running AI deepfake detection models
                </p>
              </div>
              <div className="flex gap-1 mt-1">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: "#2F7EF7" }}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{
                      duration: 1.2,
                      delay: i * 0.2,
                      repeat: Number.POSITIVE_INFINITY,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-4 px-6 text-center"
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "oklch(0.57 0.19 258 / 0.1)" }}
              >
                <Upload className="w-7 h-7" style={{ color: "#2F7EF7" }} />
              </div>
              <div>
                <p
                  className="text-sm font-semibold"
                  style={{ color: "#F2F6FA" }}
                >
                  Drag &amp; drop your file here
                </p>
                <p className="text-xs mt-1" style={{ color: "#A9B4C0" }}>
                  or click to browse
                </p>
              </div>
              <div className="flex items-center gap-3 mt-1">
                <div
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs"
                  style={{ backgroundColor: "#1B2733", color: "#A9B4C0" }}
                >
                  <FileImage className="w-3.5 h-3.5" />
                  JPG, PNG, WEBP, GIF
                </div>
                <div
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs"
                  style={{ backgroundColor: "#1B2733", color: "#A9B4C0" }}
                >
                  <FileVideo className="w-3.5 h-3.5" />
                  MP4, MOV, AVI, WEBM
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      {error && (
        <p
          className="text-xs mt-2 text-center"
          style={{ color: "#E25555" }}
          data-ocid="upload.error_state"
        >
          {error}
        </p>
      )}

      <button
        data-ocid="upload.upload_button"
        type="button"
        disabled={isAnalyzing}
        onClick={() => !isAnalyzing && inputRef.current?.click()}
        className="mt-3 w-full py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 disabled:opacity-50"
        style={{ backgroundColor: "#2F7EF7", color: "#fff" }}
      >
        {isAnalyzing ? "Analyzing..." : "Select File to Analyze"}
      </button>
    </div>
  );
}
