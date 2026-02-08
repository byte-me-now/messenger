import type { LoginForm } from "@/features/auth/sign-in/model/types.ts";
import { useFormContext } from "react-hook-form";
import { Input } from "@heroui/input";

const PassField = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<LoginForm>();

  return (
    <Input
      isRequired
      errorMessage={errors.password?.message}
      isInvalid={!!errors.password}
      label={"Пароль"}
      size={"lg"}
      type={"password"}
      {...register("password", {
        required: true,
        pattern: {
          value: /^(?=.*[A-Za-zА-Яа-яЁё])(?=.*\d)[A-Za-zА-Яа-яЁё\d]{8,}$/,
          message: "Минимум 8 символов: буква и цифра",
        },
      })}
    />
  );
};

export default PassField;
