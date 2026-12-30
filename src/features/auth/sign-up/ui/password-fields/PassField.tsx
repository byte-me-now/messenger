import type { PassFieldProps, RegisterForm } from "../../model/types";
import { Input } from "@heroui/input";
import { useFormContext } from "react-hook-form";

export default function PassField({ error, name, label }: PassFieldProps) {
  const { register, getValues } = useFormContext<RegisterForm>();
  const repeat = name === "repeatPassword";

  return (
    <Input
      isRequired
      autoComplete="new-password"
      errorMessage={error?.message}
      isInvalid={!!error}
      label={label}
      size="sm"
      type="password"
      {...register(name, {
        required: "Заполните это поле.",
        validate: (value) =>
          !repeat || getValues("password") === value || "Пароли не совпадают",
        pattern: repeat
          ? undefined
          : {
              value: /^(?=.*[A-Za-zА-Яа-яЁё])(?=.*\d).{8,}$/,
              message: "Минимум 8 символов, включая букву и цифру",
            },
      })}
    />
  );
}
