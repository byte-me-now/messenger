import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Input,
  Button,
} from "@heroui/react";
import { LockKeyhole } from "lucide-react";
import { Form } from "@heroui/form";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { deleteAuth } from "@/features/auth/delete-user";
import { filterAuthErrors } from "@/shared/lib/auth/filterAuthErrors.ts";

interface PassModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

const PassModal = ({ isOpen, onOpenChange }: PassModalProps) => {
  const navigate = useNavigate();

  const [inputError, setInputError] = useState(false);
  const [inputErrorMessage, setInputErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries()) as unknown as {
      password: string;
    };

    const result = await deleteAuth(data.password);

    if (result?.status === true) {
      navigate("/login");
      onOpenChange(false);
    } else {
      const publicErrorMessage =
        filterAuthErrors(result.error) || "Неизвестная ошибка";

      setInputError(true);
      setInputErrorMessage(publicErrorMessage);
    }
  };

  return (
    <Modal
      backdrop={"blur"}
      classNames={{
        wrapper: "px-2",
        base: "bg-transparent shadow-none",
        closeButton: "cursor-pointer",
      }}
      isOpen={isOpen}
      placement={"center"}
      size={"sm"}
      onOpenChange={onOpenChange}
    >
      <ModalContent className={"bg-white dark:bg-black"}>
        <ModalHeader
          className={"text-black dark:text-white flex flex-col gap-5"}
        >
          <LockKeyhole />
          <p>Для удаления аккаунта введите пароль</p>
        </ModalHeader>
        <Form validationBehavior="native" onSubmit={handleSubmit}>
          <ModalBody className={"w-full"}>
            <p className="text-sm">
              Действие необратимо. Профиль будет удалён, история сообщений
              останется в базе.
            </p>
            <Input
              errorMessage={inputErrorMessage}
              isInvalid={inputError}
              name={"password"}
              placeholder={"Пароль"}
              size={"lg"}
              type={"password"}
              onValueChange={() => {
                if (inputError) {
                  setInputError(false);
                  setInputErrorMessage("");
                }
              }}
            />
          </ModalBody>
          <ModalFooter>
            <Button className={"bg-red-400 text-white w-full"} type={"submit"}>
              Удалить
            </Button>
          </ModalFooter>
        </Form>
      </ModalContent>
    </Modal>
  );
};

export default PassModal;
