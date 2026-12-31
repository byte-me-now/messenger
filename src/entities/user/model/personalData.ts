import { today, getLocalTimeZone, parseDate } from "@internationalized/date";

export const countries = [
  { key: "ru", label: "Россия" },
  { key: "by", label: "Беларусь" },
  { key: "kz", label: "Казахстан" },
] as const;
export type Country = (typeof countries)[number]["key"] | "";

export function isCountry(value: string): value is Country {
  return value === "" || countries.some((item) => item.key === value);
}

export function birthDate(value?: string) {
  if (!value) return null;
  try {
    const date = parseDate(value);

    return date.toString() === value ? date : null;
  } catch {
    return null;
  }
}

export function validBirthday(value: string) {
  const date = birthDate(value);

  return !!date && date.compare(today(getLocalTimeZone())) <= 0;
}
