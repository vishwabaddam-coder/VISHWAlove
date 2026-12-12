/** True for stand-in text that the owner has not replaced yet. */
export function isPlaceholder(text: string): boolean {
  return text.trim().startsWith("[Placeholder");
}

/** Remove the "[Placeholder]" marker so the text reads cleanly. */
export function cleanText(text: string): string {
  return text.replace(/^\s*\[Placeholder\]\s*/, "");
}

/** Whole days between an ISO date (YYYY-MM-DD) and now, or null if invalid / in the future. */
export function daysSince(iso: string): number | null {
  if (!iso) return null;
  const start = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(start.getTime())) return null;
  const diff = Date.now() - start.getTime();
  if (diff < 0) return null;
  return Math.floor(diff / 86_400_000);
}

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}
