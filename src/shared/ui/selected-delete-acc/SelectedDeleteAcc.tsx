import { Select, SelectItem } from "@heroui/select";

const SelectedDeleteAcc = () => {
  return (
    <Select defaultSelectedKeys={["three"]} label={"Удалить профиль через"}>
      <SelectItem key={"one"}>1 месяц</SelectItem>
      <SelectItem key={"two"}>3 месяца</SelectItem>
      <SelectItem key={"three"}>6 месяцев</SelectItem>
    </Select>
  );
};

export default SelectedDeleteAcc;
