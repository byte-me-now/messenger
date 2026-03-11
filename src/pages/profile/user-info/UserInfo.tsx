import type { UserInfo } from "@/pages/profile/user-info/model/types.ts";
import { Pen } from "lucide-react";
import { useDisclosure } from "@heroui/react";
import LogoutButton from "@/features/auth/log-out/ui/LogoutButton.tsx";
import { useThemeContext } from "@/pages/profile/model/user-context.ts";
import { ProfileAvatar } from "@/shared/ui";
import ImageModal from "@/shared/ui/image-modal/ImageModal.tsx";

const UserInfo = ({ name, surname, srcAvatar }: UserInfo) => {
  const { setActiveOverlay } = useThemeContext();
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  return (
    <div className={"text-center relative mt-5"}>
      <button className={"w-max"} onClick={onOpen}>
        <ProfileAvatar srcAvatar={srcAvatar} />
      </button>
      <p className={"font-display text-3xl mt-3 text-white"}>
        {name} {surname}
      </p>
      <LogoutButton
        className={"absolute left-2 top-0 text-white cursor-pointer"}
      />
      <Pen
        className={"absolute right-2 top-0 text-white cursor-pointer"}
        onClick={() => setActiveOverlay("profile")}
      />

      <ImageModal
        isOpen={isOpen}
        srcAvatar={srcAvatar}
        onOpenChange={onOpenChange}
      />
    </div>
  );
};

export default UserInfo;
