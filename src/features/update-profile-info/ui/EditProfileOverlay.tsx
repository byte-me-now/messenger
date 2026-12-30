import { Modal, ModalContent, ModalBody, ModalHeader } from "@heroui/react";
import { useRevalidator } from "react-router-dom";
import { ProfileOverlayProps } from "../model/types";
import UploadAvatar from "./UploadAvatar";
import { FormUpdateInfo } from "./FormUpdateInfo";

export default function EditProfileOverlay({
  onClose,
  srcAvatar,
  open,
}: ProfileOverlayProps) {
  const { revalidate } = useRevalidator();

  return (
    <Modal
      isOpen={open}
      placement="center"
      scrollBehavior="inside"
      onClose={onClose}
    >
      <ModalContent>
        <ModalHeader>Изменить профиль</ModalHeader>
        <ModalBody className="pb-6">
          <UploadAvatar revalidate={revalidate} srcAvatar={srcAvatar} />
          <FormUpdateInfo onClose={onClose} />
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
