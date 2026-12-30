type countryCode = "ru" | "by" | "kz";

export interface UserData {
  name: string;
  surname: string;
  email: string;
  country: countryCode | "";
  created_at: string;
  dateOfBirth: string;
  avatarUrl?: string;
  bio?: string;
}

export type Profile = Required<
  Pick<UserData, "name" | "surname" | "bio" | "avatarUrl">
>;
export type Person = Profile & { id: string };
export type Account = UserData & { id: string };
