import type {
  PassFieldProps,
  RegisterForm,
} from "@/features/auth/sign-up/model/types";
import { Input } from "@heroui/input";
import { useFormContext } from "react-hook-form";

const PassField = ({ error, name, label }: PassFieldProps) => {
  const { register, getValues, trigger } = useFormContext<RegisterForm>();

  const validate = () => {
    return (
      getValues("password") === getValues("repeatPassword") ||
      "Пароли не совпадают"
    );
  };

  const handleChange = () => {
    return name === "password"
      ? trigger("repeatPassword")
      : trigger("password");
  };

  return (
    <Input
      isRequired
      errorMessage={error?.message}
      isInvalid={!!error}
      label={label}
      size={"sm"}
      type={"password"}
      {...register(name, {
        required: "Заполните это поле.",
        validate: { validate },
        onChange: handleChange,
        pattern: {
          value: /^(?=.*[A-Za-zА-Яа-яЁё])(?=.*\d)[A-Za-zА-Яа-яЁё\d]{8,}$/,
          message: "Минимум 8 символов: буква и цифра",
        },
      })}
    />
  );
};

export default PassField;
