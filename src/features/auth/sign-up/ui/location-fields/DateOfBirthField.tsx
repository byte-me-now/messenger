import { useFormContext } from "react-hook-form";
import { today, getLocalTimeZone } from "@internationalized/date";
import { RegisterForm } from "../../model/types";

export default function DateOfBirthField() {
  const { register } = useFormContext<RegisterForm>();

  return (
    <label className="flex w-full flex-col gap-1 rounded-xl bg-default-100 px-3 py-2 text-xs">
      Дата рождения *
      <input
        required
        className="min-h-6 w-full bg-transparent text-sm"
        max={today(getLocalTimeZone()).toString()}
        type="date"
        {...register("dateOfBirth", { required: true })}
      />
    </label>
  );
}
