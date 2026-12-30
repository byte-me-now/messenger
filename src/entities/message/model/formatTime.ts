import type { Timestamp } from "firebase/firestore";
export function time(date?: Timestamp) {
  return (
    date
      ?.toDate()
      .toLocaleTimeString("ru", { hour: "2-digit", minute: "2-digit" }) ?? "…"
  );
}
export function day(date?: Timestamp) {
  const d = date?.toDate() ?? new Date();

  if (d.toDateString() === new Date().toDateString()) return "Сегодня";

  return d.toLocaleDateString("ru", {
    day: "numeric",
    month: "long",
    year: d.getFullYear() === new Date().getFullYear() ? undefined : "numeric",
  });
}
