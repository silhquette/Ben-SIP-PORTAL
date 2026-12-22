export { cn } from "cn";

export type AnswerValue = unknown;

export function getAnswerValue(value: AnswerValue, fallback = "-"): string {
  return value === undefined || value === null || value === ""
    ? fallback
    : String(value);
}

export function getNumberValue(value: unknown): number | null {
  const number = typeof value === "number" ? value : Number(value);
  return Number.isFinite(number) ? number : null;
}

export function formatDate(
  value: AnswerValue,
  dateStyle: "short" | "medium" | "long" = "medium",
): string {
  if (!value) return "-";
  const date = new Date(String(value));
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle,
    timeStyle: "short",
  }).format(date);
}

export function formatDateTimeLocal(value: unknown): string {
  if (!value) return "";
  const text = String(value);
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(text)) return text;
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return `${text}T00:00`;
  const date = new Date(text);
  if (Number.isNaN(date.getTime())) return "";
  const pad = (part: number) => String(part).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function formatPercentage(value: number): string {
  return `${value.toFixed(1)}%`;
}

export function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function maskString(
  value: string,
  length: number,
  visibleStart = 0,
  visibleEnd = 4,
  maskCharacter = "*",
): string {
  const outputLength = Math.max(0, Math.floor(length));
  const mask = maskCharacter[0] ?? "*";
  if (outputLength === 0) return "";

  const start = Math.min(outputLength, Math.max(0, Math.floor(visibleStart)));
  const end = Math.min(outputLength - start, Math.max(0, Math.floor(visibleEnd)));
  const maskedLength = outputLength - start - end;

  return `${value.slice(0, start).padEnd(start, mask)}${mask.repeat(maskedLength)}${end > 0 ? value.slice(-end).padStart(end, mask) : ""}`;
}
