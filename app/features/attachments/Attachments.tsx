"use client";
import { getError } from "@/lib/utils";
import { useAttachments, useDeleteAttachment, useUpload } from "./hooks";
type Props = { slug: string; pid: string; issueId: string };
export function Attachments({ slug, pid, issueId }: Props) {
  const { data: files = [] } = useAttachments(slug, pid, issueId);
  const upload = useUpload(slug, pid, issueId);
  const remove = useDeleteAttachment(slug, pid, issueId);
  function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) upload.mutate(file);
    e.target.value = "";
  }
  return (
    <div className="space-y-2 text-sm">
      {files.map((f) => (
        <div key={f.id} className="flex items-center gap-2">
          <a href={f.download_url} target="_blank" rel="noreferrer" className="flex-1 underline">
            {f.file_name}
          </a>
          <span className="text-gray-500">{Math.round(f.file_size / 1024)} KB</span>
          <button onClick={() => remove.mutate(f.id)} className="text-red-600">Нест</button>
        </div>
      ))}
      {upload.isPending && <progress value={upload.progress} max={100} className="w-full" />}
      <input type="file" onChange={onPick} />
      <p className="error">{getError(upload.error)}</p>
    </div>
  );
}
