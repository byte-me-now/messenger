import { FieldError } from "react-hook-form";
export interface RegisterForm {
  name: string;
  surname?: string;
  dateOfBirth: string;
  country?: string;
  email: string;
  password: string;
  repeatPassword: string;
}

export interface PassFieldProps {
  error: FieldError | undefined;
  name: "password" | "repeatPassword";
  label: string;
}
