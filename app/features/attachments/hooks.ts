
import { useState } from "react";
import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { issuesUrl } from "@/features/issues/hooks";
import type { Attachment } from "@/types/api";
const listUrl = (slug: string, pid: string, id: string) =>
  `${issuesUrl(slug, pid)}${id}/attachments/`;
const fileUrl = (slug: string, pid: string, fileId: string) =>
  `/workspaces/${slug}/projects/${pid}/attachments/${fileId}`;
export function useAttachments(slug: string, pid: string, id: string) {
  return useQuery({
    queryKey: ["attachments", id],
    queryFn: () => api.get<Attachment[]>(listUrl(slug, pid, id)).then((r) => r.data),
  });
}
export function useUpload(slug: string, pid: string, id: string) {
  const qc = useQueryClient();
  const [progress, setProgress] = useState(0);
  const mutation = useMutation({
    mutationFn: async (file: File) => {
      const { data } = await api.post(listUrl(slug, pid, id), {
        file_name: file.name,
        file_size: file.size,
        mime_type: file.type || "application/octet-stream",
      });
      try {
        await axios.put(data.upload.url, file, {
          headers: data.upload.headers,
          onUploadProgress: (e) =>
            setProgress(Math.round((e.loaded / (e.total ?? file.size)) * 100)),
        });
      } catch (err) {
        await api.delete(fileUrl(slug, pid, data.attachment.id));
        throw err;
      }
    },
    onSettled: () => {
      setProgress(0);
      qc.invalidateQueries({ queryKey: ["attachments", id] });
    },
  });
  return { ...mutation, progress };
}
export function useDeleteAttachment(slug: string, pid: string, id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (fileId: string) => api.delete(fileUrl(slug, pid, fileId)),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["attachments", id] }),
  });
}
