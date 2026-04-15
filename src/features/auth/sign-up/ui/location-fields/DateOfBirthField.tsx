import { Controller, useFormContext } from "react-hook-form";
import { DatePicker } from "@heroui/date-picker";
import { today, getLocalTimeZone } from "@internationalized/date";
import { RegisterForm } from "@/features/auth/sign-up/model/types";

const DateOfBirthField = () => {
  const { control } = useFormContext<RegisterForm>();

  return (
    <Controller
      control={control}
      name="dateOfBirth"
      render={({ field: { onChange, value, ref } }) => (
        <DatePicker
          ref={ref}
          isRequired
          showMonthAndYearPickers
          label="Дата рождения"
          maxValue={today(getLocalTimeZone())}
          value={value as any}
          onChange={onChange}
        />
      )}
      rules={{ required: true }}
    />
  );
};

export default DateOfBirthField;
