"use client";
import { useState } from "react";
import { toast } from "sonner";
import { WorkshopRecord, workshopsApi } from "@/lib/api/endpoints/workshops";
export function WorkshopRecordings({ workshops }: { workshops: WorkshopRecord[] }) {
  const [uploading, setUploading] = useState<string | null>(null);
  const completed = workshops.filter(w => w.status === "completed");
  if (!completed.length) return null;
  return <section className="mt-6 rounded-xl bg-white p-4"><h2 className="mb-3 font-semibold">Upload completed workshop recordings</h2>
    <div className="space-y-3">{completed.map(w => <div key={w.id} className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
      <div><p className="font-medium">{w.title}</p><p className="text-sm text-gray-500">{w.course.title} - {w.lesson.title}</p></div>
      <label className="cursor-pointer rounded border px-3 py-2 text-sm">{uploading === w.id ? "Uploading..." : "Choose recording"}
        <input type="file" accept="video/*" className="sr-only" disabled={!!uploading} onChange={async e => {
          const file = e.target.files?.[0]; if (!file) return; e.target.value = ""; setUploading(w.id);
          try { await workshopsApi.uploadRecording(w.id, file); toast.success("Recording added to the lesson."); }
          catch (error) { toast.error(error instanceof Error ? error.message : "Upload failed"); } finally { setUploading(null); }
        }} />
      </label></div>)}</div></section>;
}
