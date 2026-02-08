import { Controller, useFormContext } from "react-hook-form";
import { DatePicker } from "@heroui/date-picker";
import { CalendarDate, parseDate } from "@internationalized/date";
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
          label="Дата рождения"
          maxValue={parseDate(new Date().toISOString().split("T")[0])}
          placeholderValue={new CalendarDate(2009, 5, 20)}
          value={value || null}
          onChange={onChange}
        />
      )}
      rules={{ required: true }}
    />
  );
};

export default DateOfBirthField;
