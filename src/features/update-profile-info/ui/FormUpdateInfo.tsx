import { Input, Textarea } from "@heroui/input";
import { Button } from "@heroui/button";
import { Form } from "@heroui/form";
import { useLoaderData } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { useDisclosure } from "@heroui/react";
import updateUserInfo from "@/features/update-profile-info/api/info/updateUserInfo.ts";
import { ResetSubmitButtons, SelectedDeleteAcc } from "@/shared/ui";
import { UpdateInfoFormProps } from "@/features/update-profile-info/model/types.ts";
import { UserData } from "@/entities/user/api/types.ts";
import { getAuthSession } from "@/shared/lib/auth";
import { PassModal } from "@/shared/ui";

// TODO упростить код

export const FormUpdateInfo = ({ onClose }: UpdateInfoFormProps) => {
  const initialData = useLoaderData() as UserData;
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [password, setPassword] = useState("");

  const [formData, setFormData] = useState({
    name: initialData.name,
    surname: initialData.surname,
    bio: initialData.bio,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    // TODO отправить данные на FIREBASE
  }, [setPassword]);
  s;

  const callUpdateInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    const user = await getAuthSession();

    if (user?.uid) {
      await updateUserInfo({
        name: formData.name,
        surname: formData.surname,
        bio: formData.bio ? formData.bio : "",
        userId: user.uid,
      });

      location.reload();
    }
  };

  const handleDeleteAcc = () => {
    onOpen();
  };

  return (
    <>
      <Form className={"flex flex-col gap-2 mt-5"}>
        <Input
          name={"name"}
          placeholder={"Имя"}
          size={"lg"}
          value={formData.name}
          onChange={handleChange}
        />
        <Input
          name={"surname"}
          placeholder={"Фамилия"}
          size={"lg"}
          value={formData.surname}
          onChange={handleChange}
        />
        <Textarea
          name={"bio"}
          placeholder={"Напишите о себе"}
          size={"lg"}
          value={formData.bio}
          onChange={handleChange}
        />
        <SelectedDeleteAcc />

        <Button
          className={"font-semibold text-md text-red-400 mx-auto"}
          onPress={handleDeleteAcc}
        >
          Удалить профиль
        </Button>

        <ResetSubmitButtons
          onCloseAction={onClose}
          onCloseText={"Отменить"}
          onSubmitAction={callUpdateInfo}
          onSubmitText={"Сохранить"}
        />
      </Form>

      <PassModal
        isOpen={isOpen}
        setPassword={setPassword}
        onOpenChange={onOpenChange}
      />
    </>
  );
};
