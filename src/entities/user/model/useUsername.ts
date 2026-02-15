import type { UserData } from "@/entities/user/api/types.ts";

export const useUsername = () => {
  const rawData = localStorage.getItem("data");
  const data: UserData | null = rawData ? JSON.parse(rawData) : null;

  if (data) {
    return { name: data.name, surname: data.surname };
  }

  return null;
};
