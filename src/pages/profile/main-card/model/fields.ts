import type { FieldItem } from "@/pages/profile/main-card/model/types.ts";
import {
  Bookmark,
  Info,
  LockKeyhole,
  ShieldCheck,
  SunMoon,
} from "lucide-react";

export const mainFields: FieldItem[] = [
  {
    Icon: LockKeyhole,
    text: "Безопасность",
  },
  {
    Icon: ShieldCheck,
    text: "Конфиденциальность",
  },
  {
    Icon: Bookmark,
    text: "Избранное",
  },
  {
    Icon: SunMoon,
    text: "Внешний вид",
    isLast: true,
    name: "theme",
  },
];

export const fields: FieldItem[] = [
  {
    Icon: Info,
    text: "О приложении",
    isLast: true,
  },
];
