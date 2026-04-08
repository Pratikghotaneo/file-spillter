"use client";

import { useState } from "react";

export default function UploadCard() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  const handleUpload = async () => {
    if (!file) return;

    setLoading(true);
    setDownloadUrl(null);

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/split-excel", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
      alert("Error processing file");
      setLoading(false);
      return;
    }

    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);

    setDownloadUrl(url);
    setLoading(false);
  };

  return (
    <div className="w-full max-w-xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl">
      <h2 className="text-xl font-semibold text-white mb-4">
        Split Excel by Program Name
      </h2>

      {/* Upload Box */}
      <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-500 rounded-xl cursor-pointer hover:border-blue-400 transition">
        <input
          type="file"
          accept=".xlsx,.xls"
          className="hidden"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />

        <p className="text-gray-300 text-sm">
          Drag & drop or click to upload Excel
        </p>
      </label>

      {/* File Info */}
      {file && (
        <div className="mt-4 text-sm text-gray-300">
          <p>📄 {file.name}</p>
          <p>Size: {(file.size / 1024).toFixed(2)} KB</p>
        </div>
      )}

      {/* Buttons */}
      <div className="mt-6 flex gap-3">
        <button
          onClick={handleUpload}
          disabled={!file || loading}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition disabled:opacity-50"
        >
          {loading ? "Processing..." : "Upload & Split"}
        </button>

        {downloadUrl && (
          <a
            href={downloadUrl}
            download="split.xlsx"
            className="flex-1 text-center bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition"
          >
            Download
          </a>
        )}
      </div>
    </div>
  );
}