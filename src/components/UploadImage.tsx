"use client";

import { useState } from "react";
import Image from "next/image";
import { UploadCloud, Trash2 } from "lucide-react";
import { getUploadSignature, uploadToCloudinary, deleteFromCloudinary } from "@/services/uploads";

export type UploadValue = {
  url: string;
  publicId: string;
} | null;

function getErrMsg(e: unknown, fallback = "Operation failed") {
  if (e && typeof e === "object" && "message" in e && typeof (e as { message?: string }).message === "string") {
    return (e as { message: string }).message;
  }
  return fallback;
}

export default function UploadImage({
  label = "Image",
  value,
  onChange,
  disabled,
}: {
  label?: string;
  value: UploadValue;
  onChange: (v: UploadValue) => void;
  disabled?: boolean;
}) {
  const [progress, setProgress] = useState<number>(0);
  const [busy, setBusy] = useState(false);

  const onPick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setBusy(true);
      setProgress(10);

      const sign = await getUploadSignature();
      setProgress(35);

      const up = await uploadToCloudinary(file, sign);
      setProgress(100);

      onChange({ url: up.secure_url, publicId: up.public_id });
    } catch (err: unknown) {
      alert(getErrMsg(err, "Upload failed"));
    } finally {
      setBusy(false);
      setTimeout(() => setProgress(0), 500);
    }
  };

  const onRemove = async () => {
    if (!value?.publicId) {
      onChange(null);
      return;
    }
    try {
      setBusy(true);
      await deleteFromCloudinary(value.publicId);
      onChange(null);
    } catch (e: unknown) {
      alert(getErrMsg(e, "Delete failed"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-gray-700">{label}</label>

      {!value ? (
        <label className="flex items-center justify-center w-full h-40 border-2 border-dashed rounded-xl cursor-pointer hover:bg-emerald-50/40 border-emerald-200 text-emerald-700">
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={onPick}
            disabled={disabled || busy}
          />
          <div className="flex flex-col items-center gap-2">
            <UploadCloud className="w-6 h-6" />
            <span className="text-sm font-medium">
              {busy ? "Uploading..." : "Click to choose image"}
            </span>
            {progress > 0 && (
              <div className="w-40 h-1.5 bg-emerald-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}
          </div>
        </label>
      ) : (
        <div className="relative w-full h-48 rounded-xl overflow-hidden border-2 border-emerald-200">
          <Image
            src={value.url}
            alt="uploaded"
            fill
            className="object-cover"
            sizes="(max-width:768px) 100vw, 50vw"
          />
          <button
            type="button"
            onClick={onRemove}
            disabled={disabled || busy}
            className="absolute top-2 right-2 inline-flex items-center gap-1 px-3 py-1.5 bg-red-50 border border-red-200 text-red-600 rounded-lg hover:bg-red-100"
          >
            <Trash2 className="w-4 h-4" />
            Remove
          </button>
        </div>
      )}
    </div>
  );
}
