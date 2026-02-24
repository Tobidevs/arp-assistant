"use client";

import { useState, useCallback } from "react";
import { uploadDocument } from "@/lib/api";

const PDF_TYPE = "application/pdf";

export function DocumentUpload() {
  const [status, setStatus] = useState<"idle" | "uploading" | "success" | "error">("idle");
  const [message, setMessage] = useState<string>("");
  const [filename, setFilename] = useState<string>("");
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback(async (file: File | null) => {
    if (!file) return;
    if (file.type !== PDF_TYPE) {
      setStatus("error");
      setMessage("Please upload a PDF file only.");
      return;
    }
    setFilename(file.name);
    setStatus("uploading");
    setMessage("");
    try {
      const result = await uploadDocument(file);
      if (result.error) {
        setStatus("error");
        setMessage(result.error);
      } else {
        setStatus("success");
        setMessage(result.message ?? "File uploaded and ingested successfully");
      }
    } catch (err) {
      setStatus("error");
      setMessage("Failed to upload. Is the backend running?");
    }
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      handleFile(file ?? null);
    },
    [handleFile]
  );

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const onFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      handleFile(file ?? null);
      e.target.value = "";
    },
    [handleFile]
  );

  return (
    <section className="w-full max-w-2xl">
      <h2 className="mb-2 text-sm font-medium text-zinc-600 dark:text-zinc-400">
        Upload document
      </h2>
      <label
        htmlFor="file-upload"
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        className={`
          flex min-h-[120px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-4 py-2 transition-colors
          ${
            isDragging
              ? "border-zinc-400 bg-zinc-100 dark:border-zinc-500 dark:bg-zinc-800"
              : "border-zinc-300 hover:border-zinc-400 dark:border-zinc-600 dark:hover:border-zinc-500"
          }
        `}
      >
        <input
          type="file"
          accept={PDF_TYPE}
          onChange={onFileSelect}
          className="hidden"
          id="file-upload"
        />
        <span className="text-sm text-zinc-600 dark:text-zinc-400">
          Drag and drop a PDF here, or click to select
        </span>
      </label>
      {status !== "idle" && (
        <div
          className={`mt-2 text-sm ${
            status === "error"
              ? "text-red-600 dark:text-red-400"
              : status === "success"
                ? "text-green-600 dark:text-green-400"
                : "text-zinc-600 dark:text-zinc-400"
          }`}
        >
          {status === "uploading" && "Uploading…"}
          {status === "success" && (
            <>
              <span className="font-medium">{filename}</span> — {message}
            </>
          )}
          {status === "error" && message}
        </div>
      )}
    </section>
  );
}
