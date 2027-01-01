"use client";

import React, { useRef, useState } from "react";
import { Upload } from "lucide-react";

interface ImageInputProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  portrait?: boolean;
}

const ALLOWED_IMAGE_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);

export function ImageInput({
  label = "Image URL or Upload",
  value,
  onChange,
  portrait = false,
}: ImageInputProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploadError, setUploadError] = useState("");

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError("");
    const file = e.target.files?.[0];
    if (!file) return;
    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      setUploadError("Please upload a JPG, PNG, or WebP image.");
      return;
    }
    if (file.size > 1.5 * 1024 * 1024) {
      setUploadError("Please choose an image smaller than 1.5MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-slate-700">{label}</label>
      <div className="flex items-start gap-3">
        <div className="w-20 h-20 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
          {value ? (
            <img
              src={value}
              alt="Preview"
              className={`w-full h-full object-cover ${portrait ? "object-top" : ""}`}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[10px] text-slate-400">
              No Image
            </div>
          )}
        </div>
        <div className="flex-1 space-y-2 min-w-0">
          <input
            type="text"
            value={value}
            onChange={(e) => {
              setUploadError("");
              onChange(e.target.value);
            }}
            placeholder="https://... or upload image file"
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
          />
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
            >
              <Upload className="w-3.5 h-3.5" />
              Upload Photo
            </button>
            {uploadError && (
              <span className="text-[11px] font-medium text-rose-600">{uploadError}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
