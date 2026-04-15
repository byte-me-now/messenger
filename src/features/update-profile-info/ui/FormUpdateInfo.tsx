import { Input, Textarea } from "@heroui/input";
import { Button } from "@heroui/button";
import { Form } from "@heroui/form";
import { useLoaderData, useRevalidator } from "react-router-dom";
import React from "react";
import { useDisclosure } from "@heroui/react";
import updateUserInfo from "@/features/update-profile-info/api/info/updateUserInfo.ts";
import { ResetSubmitButtons, SelectedDeleteAcc } from "@/shared/ui";
import { UpdateInfoFormProps } from "@/features/update-profile-info/model/types.ts";
import { UserData } from "@/entities/user/api/types.ts";
import { getAuthSession } from "@/shared/lib/auth";
import { PassModal } from "@/features/auth/delete-user";

export const FormUpdateInfo = ({ onClose }: UpdateInfoFormProps) => {
  const initialData = useLoaderData() as UserData;
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const { revalidate } = useRevalidator();

  const handleSubmit = async (e: React.FormEvent<any>) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(e.currentTarget));
    const user = await getAuthSession();

    if (user?.uid) {
      await updateUserInfo({
        name: data.name as string,
        surname: data.surname as string,
        bio: (data.bio as string) || "",
        userId: user.uid,
      });

      revalidate();
      onClose();
    }
  };

  return (
    <>
      <Form className={"flex flex-col gap-2 mt-5"} onSubmit={handleSubmit}>
        <Input
          defaultValue={initialData.name}
          name={"name"}
          placeholder={"Имя"}
          size={"lg"}
        />
        <Input
          defaultValue={initialData.surname}
          name={"surname"}
          placeholder={"Фамилия"}
          size={"lg"}
        />
        <Textarea
          defaultValue={initialData.bio}
          name={"bio"}
          placeholder={"Напишите о себе"}
          size={"lg"}
        />
        <SelectedDeleteAcc />

        <Button
          className={"font-semibold text-md text-red-400 mx-auto"}
          onPress={onOpen}
        >
          Удалить профиль
        </Button>

        <ResetSubmitButtons
          onCloseAction={onClose}
          onCloseText={"Отменить"}
          onSubmitText={"Сохранить"}
        />
      </Form>

      <PassModal isOpen={isOpen} onOpenChange={onOpenChange} />
    </>
  );
};
