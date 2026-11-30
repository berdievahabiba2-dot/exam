import { isAxiosError } from "axios";

// Хатои API: { error: { code, message } } → матн барои корбар
export function getError(e: unknown): string {
  if (!e) return "";
  if (isAxiosError(e)) return e.response?.data?.error?.message ?? e.message;
  return "Хато рух дод";
}

// "2026-12-04" → "2026-12-04T00:00:00.000Z" (API datetime мехоҳад)
export const toIso = (d?: string) => (d ? new Date(d).toISOString() : undefined);