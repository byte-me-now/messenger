import type { RegisterForm } from "../../model/types";
import { Controller, useFormContext } from "react-hook-form";
import DateOfBirthField from "./DateOfBirthField";
import EmailField from "./EmailField";
import CountrySelect from "@/entities/user/ui/CountrySelect";

export default function LocationFields() {
  const { control } = useFormContext<RegisterForm>();

  return (
    <>
      <DateOfBirthField />
      <Controller
        control={control}
        defaultValue=""
        name="country"
        render={({ field }) => (
          <CountrySelect value={field.value} onChange={field.onChange} />
        )}
      />
      <EmailField />
    </>
  );
}
