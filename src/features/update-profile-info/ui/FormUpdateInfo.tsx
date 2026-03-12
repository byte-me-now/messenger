import { Input, Textarea } from "@heroui/input";
import { Button } from "@heroui/button";
import { Form } from "@heroui/form";
import { ResetSubmitButtons, SelectedDeleteAcc } from "@/shared/ui";
import { UpdateInfoFormProps } from "@/features/update-profile-info/model/types.ts";
// TODO проверить все интерфейсы
export const FormUpdateInfo = ({
  name,
  surname,
  onClose,
}: UpdateInfoFormProps) => {
  return (
    <Form className={"flex flex-col gap-2 mt-5"}>
      <Input placeholder={"Имя"} size={"lg"} value={name} />
      <Input placeholder={"Фамилия"} size={"lg"} value={surname} />
      <Textarea placeholder={"Напишите о себе"} size={"lg"} />
      <SelectedDeleteAcc />

      <Button className={"font-semibold text-md text-red-400 mx-auto"}>
        Удалить профиль
      </Button>

      <ResetSubmitButtons
        onCloseAction={onClose}
        onCloseText={"Отменить"}
        onSubmitText={"Сохранить"}
      />
    </Form>
  );
};
