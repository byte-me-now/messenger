import { Modal, ModalContent, ModalHeader, ModalBody } from "@heroui/react";
import ThemeSwitch from "./ThemeSwitch";

export default function ThemeOverlay({
  onClose,
  open,
}: {
  onClose: () => void;
  open: boolean;
}) {
  return (
    <Modal isOpen={open} placement="center" onClose={onClose}>
      <ModalContent>
        <ModalHeader>Внешний вид</ModalHeader>
        <ModalBody className="pb-6">
          <ThemeSwitch />
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
