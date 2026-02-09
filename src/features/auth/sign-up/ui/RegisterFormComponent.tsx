import type { RegisterForm } from "@/features/auth/sign-up/model/types.ts";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Divider } from "@heroui/divider";
import { Form } from "@heroui/form";
import { Button } from "@heroui/button";
import { FormProvider, useForm } from "react-hook-form";
import { useFetcher } from "react-router-dom";
import {
  LocationFields,
  PasswordFields,
  PersonalFields,
  FormHeader,
} from "@/features/auth/sign-up";
import { ThemeSwitch } from "@/app/hero-ui/theme-switch.tsx";

const RegisterFormComponent = () => {
  const methods = useForm<RegisterForm>({
    mode: "onChange",
  });
  const { handleSubmit } = methods;
  const fetcher = useFetcher();

  const onSubmit = (data: RegisterForm) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { repeatPassword, ...rest } = data;
    const payload = {
      ...rest,
      dateOfBirth: data.dateOfBirth.toString(),
      surname: data.surname || "",
      country: data.country || "",
    };

    fetcher.submit(payload, {
      method: "POST",
      action: "/register",
    });
  };

  // TODO Чекнуть изменение адаптивности при размерах экрана (items-center)

  return (
    <Form className={"max-w-[600px] w-full"} onSubmit={handleSubmit(onSubmit)}>
      <Card isBlurred className={"w-full"}>
        <CardHeader className="flex justify-center">
          <FormHeader />
          <ThemeSwitch className="absolute right-2 top-2" />
        </CardHeader>

        <CardBody className={"flex flex-col gap-3 mx-auto"}>
          <FormProvider {...methods}>
            <PersonalFields />
            <Divider />
            <LocationFields />
            <Divider />
            <PasswordFields />
          </FormProvider>
          <Button
            className={"font-bold text-lg mt-4"}
            color={"primary"}
            type="submit"
          >
            Продолжить
          </Button>
        </CardBody>
      </Card>
    </Form>
  );
};

export default RegisterFormComponent;
