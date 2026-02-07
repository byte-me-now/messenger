import { Card, CardBody, CardHeader } from "@heroui/card";
import { Divider } from "@heroui/divider";
import { Form } from "@heroui/form";
import { Button } from "@heroui/button";
import {
  LocationFields,
  PasswordFields,
  PersonalFields,
  FormHeader,
} from "@/features/auth/sign-up/index";

const RegisterForm = () => {
  return (
    <>
      <Form className={"max-w-[600px] w-full mt-20"}>
        <Card isBlurred className={"w-full"}>
          <CardHeader className="flex justify-center">
            <FormHeader />
          </CardHeader>

          <CardBody className={"flex flex-col gap-3 mx-auto"}>
            <PersonalFields />
            <Divider />
            <LocationFields />
            <Divider />
            <PasswordFields />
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
    </>
  );
};

export default RegisterForm;
