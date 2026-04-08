"use client";

import { UploadCloud } from "lucide-react";

export default function FileUpload({ onUpload }: any) {
  return (
    <div className="border-2 border-dashed border-gray-600 p-8 rounded-xl text-center mb-6">
      <UploadCloud className="mx-auto mb-3" size={40} />
      <p className="text-gray-400 mb-2">Upload Excel File</p>

      <input
        type="file"
        accept=".xlsx,.xls"
        onChange={(e) =>
          e.target.files && onUpload(e.target.files[0])
        }
      />
    </div>
  );
}