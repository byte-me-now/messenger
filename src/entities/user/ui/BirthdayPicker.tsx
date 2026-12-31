import { DatePicker } from "@heroui/date-picker";
import { today, getLocalTimeZone } from "@internationalized/date";
import { birthDate } from "../model/personalData";

type Props = {
  value?: string;
  onChange: (value: string) => void;
  required?: boolean;
  error?: string;
};

export default function BirthdayPicker({
  value,
  onChange,
  required,
  error,
}: Props) {
  return (
    <DatePicker
      showMonthAndYearPickers
      errorMessage={error}
      granularity="day"
      isInvalid={error ? true : undefined}
      isRequired={required}
      label="Дата рождения"
      maxValue={today(getLocalTimeZone())}
      value={birthDate(value)}
      onChange={(date) => onChange(date?.toString() ?? "")}
    />
  );
}
