import { Card, CardBody, CardHeader } from "@heroui/card";
import { FormProvider, useForm } from "react-hook-form";
import { Button } from "@heroui/button";
import { Form } from "@heroui/form";
import { useFetcher } from "react-router-dom";
import FormHeader from "./FormHeader";
import EmailField from "./DataFields/EmailField.tsx";
import PassField from "./DataFields/PassField";
import { LoginForm } from "@/features/auth/sign-in/model/types.ts";
import { ThemeSwitch } from "@/app/hero-ui/theme-switch.tsx";

const LoginFormComponent = () => {
  // const methods = useForm({
  //   mode: "onChange",
  // });

  const fetcher = useFetcher();

  const methods = useForm<LoginForm>({
    mode: "onChange",
  });

  const onSubmit = (data: LoginForm) => {
    const { email, password } = data;

    fetcher.submit({ email, password }, { method: "POST", action: "/login" });
  };

  return (
    <Form
      className={"max-w-[600px] w-full"}
      onSubmit={methods.handleSubmit(onSubmit)}
    >
      <Card isBlurred className={"w-full"}>
        <CardHeader className="flex justify-center">
          <FormHeader />
          <ThemeSwitch className="absolute right-2 top-2" />
        </CardHeader>

        <CardBody className={"flex flex-col gap-3 mx-auto"}>
          <FormProvider {...methods}>
            <EmailField />

            <PassField />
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

export default LoginFormComponent;
