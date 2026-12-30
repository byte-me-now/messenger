import type { RegisterForm } from "@/features/auth/sign-up/model/types.ts";
import { Input } from "@heroui/input";
import { useFormContext } from "react-hook-form";

const EmailField = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<RegisterForm>();

  return (
    <Input
      isRequired
      errorMessage={errors.email?.message}
      isInvalid={!!errors.email}
      label={"Почта"}
      placeholder={"name@example.com"}
      size={"sm"}
      type={"email"}
      {...register("email", {
        required: {
          value: true,
          message: "Заполните это поле.",
        },
        pattern: {
          value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
          message: "Некорректный формат почты",
        },
      })}
    />
  );
};

export default EmailField;
