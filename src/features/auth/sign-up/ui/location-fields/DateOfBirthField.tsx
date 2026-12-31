import type { RegisterForm } from "../../model/types";
import { Controller, useFormContext } from "react-hook-form";
import BirthdayPicker from "@/entities/user/ui/BirthdayPicker";
import { validBirthday } from "@/entities/user/model/personalData";

export default function DateOfBirthField() {
  const { control } = useFormContext<RegisterForm>();

  return (
    <Controller
      control={control}
      defaultValue=""
      name="dateOfBirth"
      render={({ field, fieldState }) => (
        <BirthdayPicker
          required
          error={fieldState.error?.message}
          value={field.value}
          onChange={field.onChange}
        />
      )}
      rules={{
        required: "Укажите дату рождения",
        validate: (value) =>
          validBirthday(value) || "Укажите дату не позднее сегодняшней",
      }}
    />
  );
}
