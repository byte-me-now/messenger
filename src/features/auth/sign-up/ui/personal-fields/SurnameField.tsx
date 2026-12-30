import type { RegisterForm } from "@/features/auth/sign-up/model/types";
import { Input } from "@heroui/input";
import { useFormContext } from "react-hook-form";

const SurnameField = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<RegisterForm>();

  return (
    <Input
      errorMessage={errors.surname?.message}
      isInvalid={!!errors.surname?.message}
      label={"Фамилия"}
      placeholder={"Иванов"}
      size={"sm"}
      {...register("surname", {
        required: false,
        pattern: {
          value: /^[a-zA-Zа-яА-ЯёЁ]{2,30}$/,
          message: "Введите от 2 до 30 букв",
        },
      })}
    />
  );
};

export default SurnameField;
