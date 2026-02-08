import type { RegisterForm } from "@/features/auth/sign-up/model/types.ts";
import { useFormContext } from "react-hook-form";
import PassField from "@/features/auth/sign-up/ui/password-fields/PassField.tsx";

const PersonalFields = () => {
  const {
    formState: { errors },
  } = useFormContext<RegisterForm>();

  return (
    <>
      <PassField error={errors.password} label={"Пароль"} name={"password"} />
      <PassField
        error={errors.repeatPassword}
        label={"Повторный пароль"}
        name={"repeatPassword"}
      />
    </>
  );
};

export default PersonalFields;
