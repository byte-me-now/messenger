import type { RegisterForm } from "@/features/auth/sign-up/model/types.ts";
import { Select, SelectItem } from "@heroui/react";
import { useFormContext } from "react-hook-form";
import { countries } from "@/features/auth/sign-up/model/constants.ts";
import DateOfBirthField from "@/features/auth/sign-up/ui/location-fields/DateOfBirthField.tsx";
import EmailField from "@/features/auth/sign-up/ui/location-fields/EmailField.tsx";

const LocationFields = () => {
  const { register } = useFormContext<RegisterForm>();

  return (
    <>
      <DateOfBirthField />

      <Select
        label={"Страна проживания"}
        placeholder={"Выберите страну"}
        {...register("country", { required: false })}
      >
        {countries.map((country) => (
          <SelectItem key={country.key}>{country.label}</SelectItem>
        ))}
      </Select>

      <EmailField />
    </>
  );
};

export default LocationFields;
