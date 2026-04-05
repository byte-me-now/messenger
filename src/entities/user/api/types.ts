type countryCode = "ru" | "by" | "kz";

export interface UserData {
  name: string;
  surname: string;
  email: string;
  country: countryCode;
  created_at: string;
  dateOfBirth: string;
  avatarUrl?: string;
  bio?: string;
}
