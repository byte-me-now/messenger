import { Image, Modal, ModalBody, ModalContent } from "@heroui/react";

interface ImageModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  srcAvatar: string;
}

const ImageModal = ({ isOpen, onOpenChange, srcAvatar }: ImageModalProps) => (
  <Modal
    backdrop={"blur"}
    classNames={{
      wrapper: "px-2",
      base: "bg-transparent shadow-none",
      closeButton: "hidden", // Это добавит по 8px (2 * 4px) отступов от краев экрана
    }}
    isOpen={isOpen}
    placement={"center"}
    onOpenChange={onOpenChange}
  >
    <ModalContent>
      <ModalBody className="p-0 flex items-center justify-center">
        <Image
          alt={"avatar"}
          className="max-h-[90vh] object-contain"
          src={srcAvatar}
        />
      </ModalBody>
    </ModalContent>
  </Modal>
);

export default ImageModal;
