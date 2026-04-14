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
import {
  deleteUserAccount,
  deleteFirestoreInfo,
  deleteSupabaseAvatar,
} from "@/features/auth/delete-user/api";
import { filterAuthErrors } from "@/shared/lib/auth/filterAuthErrors.ts";
import { getAuthSession } from "@/shared/lib/auth";

interface PassModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

interface formValues {
  password: string;
}

const PassModal = ({ isOpen, onOpenChange }: PassModalProps) => {
  const navigate = useNavigate();

  const [inputError, setInputError] = useState(false);
  const [inputErrorMessage, setInputErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const user = await getAuthSession();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(
      formData.entries(),
    ) as unknown as formValues;
    const password = data.password;

    if (!user || !user.email) {
      return { status: false, error: "Пользователь не найден" };
    }

    await deleteFirestoreInfo(user.uid);
    await deleteSupabaseAvatar(user.uid);
    const result = await deleteUserAccount(password, user);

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
