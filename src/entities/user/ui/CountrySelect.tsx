import { Select, SelectItem } from "@heroui/react";
import { countries, isCountry, Country } from "../model/personalData";

type Props = { value?: string; onChange: (country: Country) => void };

export default function CountrySelect({ value, onChange }: Props) {
  return (
    <Select
      label="Страна проживания"
      placeholder="Выберите страну"
      selectedKeys={value ? [value] : []}
      onSelectionChange={(keys) => {
        const key = Array.from(keys)[0]?.toString() ?? "";

        if (isCountry(key)) onChange(key);
      }}
    >
      {countries.map((country) => (
        <SelectItem key={country.key}>{country.label}</SelectItem>
      ))}
    </Select>
  );
}
