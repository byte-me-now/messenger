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
      placeholder={"Виктория"}
      {...register("name", {
        required: {
          value: true,
          message: "Заполните это поле.",
        },
        pattern: {
          value: /^[a-zA-Zа-яА-ЯёЁ]{2,30}$/,
          message: "Неккоректный формат",
        },
      })}
      errorMessage={errors.name?.message}
      isInvalid={!!errors.name}
      size={"lg"}
    />
  );
};

export default NameField;
