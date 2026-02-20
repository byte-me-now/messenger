import type { UserInfo } from "@/pages/profile/user-info/model/types.ts";
import { Pen } from "lucide-react";
import {
  Modal,
  ModalContent,
  useDisclosure,
  ModalBody,
  Image,
} from "@heroui/react";
import LogoutButton from "@/features/auth/log-out/ui/LogoutButton.tsx";
import { useThemeContext } from "@/pages/profile/model/user-context.ts";
import { ProfileAvatar } from "@/shared/ui";

const UserInfo = ({ name, surname, srcAvatar }: UserInfo) => {
  const { setActiveOverlay } = useThemeContext();
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  const rawDataString = localStorage.getItem("data");
  const data = rawDataString ? JSON.parse(rawDataString) : null;
  const avatarUrl = data.avatarUrl;

  console.log(avatarUrl, srcAvatar);

  return (
    <div className={"text-center relative mt-5"}>
      <button className={"w-max"} onClick={onOpen}>
        <ProfileAvatar srcAvatar={avatarUrl} />
      </button>
      <p className={"font-display text-3xl mt-3 text-white"}>
        {name} {surname}
      </p>
      <LogoutButton className={"absolute left-2 top-0 text-white"} />
      <Pen
        className={"absolute right-2 top-0 text-white"}
        onClick={() => setActiveOverlay("profile")}
      />

      <Modal
        backdrop={"blur"}
        classNames={{
          wrapper: "px-2",
          base: "bg-transparent shadow-none",
          closeButton: "top-0 right-0 p-0 hover:bg-transparent active:scale-95", // Это добавит по 8px (2 * 4px) отступов от краев экрана
        }}
        isOpen={isOpen}
        placement={"center"}
        onOpenChange={onOpenChange}
      >
        <ModalContent>
          <ModalBody className={"py-10 px-0"}>
            <Image alt={"avatar"} src={avatarUrl} />
          </ModalBody>
        </ModalContent>
      </Modal>
    </div>
  );
};

export default UserInfo;
