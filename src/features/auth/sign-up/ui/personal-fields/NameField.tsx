import type { RegisterForm } from "@/features/auth/sign-up/model/types";
import { Input } from "@heroui/input";
import { useFormContext } from "react-hook-form";

const NameField = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<RegisterForm>();

  return (
    <Input
      isRequired
      label={"Имя"}
      placeholder={"Иван"}
      {...register("name", {
        required: {
          value: true,
          message: "Заполните это поле.",
        },
        pattern: {
          value: /^[a-zA-Zа-яА-ЯёЁ]{2,30}$/,
          message: "Введите от 2 до 30 букв",
        },
      })}
      errorMessage={errors.name?.message}
      isInvalid={!!errors.name}
      size={"sm"}
    />
  );
};

export default NameField;
