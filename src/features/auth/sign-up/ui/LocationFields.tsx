import { DatePicker } from "@heroui/date-picker";
import { CalendarDate, parseDate } from "@internationalized/date";
import { Select, SelectItem } from "@heroui/react";
import { Input } from "@heroui/input";

const LocationFields = () => {
  const countries = [
    { key: "ru", label: "Россия" },
    { key: "by", label: "Беларусь" },
    { key: "kz", label: "Казахстан" },
  ];

  return (
    <>
      <DatePicker
        isRequired
        label="Дата рождения"
        maxValue={parseDate(new Date().toISOString().split("T")[0])}
        placeholderValue={new CalendarDate(2009, 5, 20)}
      />
      <Select label={"Страна проживания"} placeholder={"Выберите страну"}>
        {countries.map((country) => (
          <SelectItem key={country.key}>{country.label}</SelectItem>
        ))}
      </Select>
      <Input
        isRequired
        label={"Почта"}
        placeholder={"email@vk.com"}
        size={"lg"}
        type={"email"}
      />
    </>
  );
};

export default LocationFields;
