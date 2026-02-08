import { CalendarDate } from "@internationalized/date";
import { FieldError, Path } from "react-hook-form";
export interface RegisterForm {
  name: string;
  surname?: string;
  dateOfBirth: CalendarDate;
  country?: string;
  email: string;
  password: string;
  repeatPassword: string;
}

export interface PassFieldProps {
  error: FieldError | undefined;
  name: Path<RegisterForm>;
  label: string;
}
