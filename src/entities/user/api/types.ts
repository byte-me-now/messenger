import type { Country } from "../model/personalData";

export interface UserData {
  name: string;
  surname: string;
  email: string;
  country: Country;
  created_at: string;
  dateOfBirth: string;
  bio?: string;
}

export type Profile = Required<Pick<UserData, "name" | "surname" | "bio">>;
export type AvatarRef = { id: string; avatarVersion?: string };
export type Person = Profile & AvatarRef;
export type Account = UserData & AvatarRef;
