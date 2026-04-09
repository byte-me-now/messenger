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

interface PassModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

const PassModal = ({ isOpen, onOpenChange }: PassModalProps) => (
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
      <ModalHeader className={"text-black dark:text-white flex flex-col gap-5"}>
        <LockKeyhole />
        <p>Для удаления аккаунта введите пароль</p>
      </ModalHeader>
      <ModalBody>
        <Input placeholder={"Пароль"} type={"password"} />
      </ModalBody>
      <ModalFooter>
        <Button className={"bg-red-400 text-white w-full"}>Удалить</Button>
      </ModalFooter>
    </ModalContent>
  </Modal>
);

export default PassModal;
