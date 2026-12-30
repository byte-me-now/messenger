import type { FieldItem } from "./types";
import { Bookmark, SunMoon, Trash2 } from "lucide-react";

export const mainFields: FieldItem[] = [
  { Icon: Bookmark, text: "Избранное", name: "saved" },
  { Icon: SunMoon, text: "Внешний вид", name: "theme" },
  { Icon: Trash2, text: "Удалить аккаунт", name: "delete" },
];
