import { Input } from "@heroui/input";

const PersonalFields = () => {
  return (
    <>
      <Input isRequired label={"Пароль"} size={"lg"} type={"password"} />
      <Input
        isRequired
        label={"Повторите пароль"}
        size={"lg"}
        type={"password"}
      />
    </>
  );
};

export default PersonalFields;
