import { Input } from "@heroui/input";

const PersonalFields = () => {
  return (
    <>
      <Input
        isRequired
        label={"Имя"}
        name={"name"}
        placeholder={"Виктория"}
        size={"lg"}
      />
      <Input
        label={"Фамилия"}
        name={"surname"}
        placeholder={"Антонова"}
        size={"lg"}
      />
    </>
  );
};

export default PersonalFields;
