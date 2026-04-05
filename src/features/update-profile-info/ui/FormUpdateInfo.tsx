import { Input, Textarea } from "@heroui/input";
import { Button } from "@heroui/button";
import { Form } from "@heroui/form";
import { redirect, useLoaderData } from "react-router-dom";
import React, { useState } from "react";
import updateUserInfo from "@/features/update-profile-info/api/info/updateUserInfo.ts";
import { ResetSubmitButtons, SelectedDeleteAcc } from "@/shared/ui";
import { UpdateInfoFormProps } from "@/features/update-profile-info/model/types.ts";
import { UserData } from "@/entities/user/api/types.ts";
import { getAuthSession } from "@/shared/lib/auth";

export const FormUpdateInfo = ({ onClose }: UpdateInfoFormProps) => {
  const initialData = useLoaderData() as UserData;
  const [formData, setFormData] = useState({
    name: initialData.name,
    surname: initialData.surname,
    bio: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const callUpdateInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    const user = await getAuthSession();

    console.log(user);

    if (user?.uid) {
      console.log(23123);
      await updateUserInfo({
        name: formData.name,
        surname: formData.surname,
        bio: formData.bio,
        userId: user.uid,
      });

      return redirect("/profile");
    }
  };

  return (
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
      <Textarea placeholder={"Напишите о себе"} size={"lg"} />
      <SelectedDeleteAcc />

      <Button className={"font-semibold text-md text-red-400 mx-auto"}>
        Удалить профиль
      </Button>

      <ResetSubmitButtons
        onCloseAction={onClose}
        onCloseText={"Отменить"}
        onSubmitAction={callUpdateInfo}
        onSubmitText={"Сохранить"}
      />
    </Form>
  );
};
