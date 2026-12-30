import type { UserInfo } from "./model/types";
import { Pencil } from "lucide-react";
import { useDisclosure } from "@heroui/react";
import { useThemeContext } from "../model/user-context";
import { useAccount } from "@/entities/user/model/useUsername";
import Portrait from "@/entities/user/ui/Portrait";
import ImageModal from "@/shared/ui/image-modal/ImageModal";

export default function UserInfo({ name, surname, srcAvatar }: UserInfo) {
  const { setActiveOverlay } = useThemeContext();
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const user = useAccount();

  return (
    <article className="panel flex flex-col items-center gap-5 text-center">
      {srcAvatar ? (
        <button aria-label="Открыть фото" onClick={onOpen}>
          <Portrait large person={user} />
        </button>
      ) : (
        <Portrait large person={user} />
      )}
      <h2 className="w-full text-2xl font-bold wrap-anywhere">
        {name} {surname}
      </h2>
      {user.bio && (
        <p className="w-full text-sm leading-6 whitespace-pre-wrap text-muted wrap-anywhere">
          {user.bio}
        </p>
      )}
      <button className="primary" onClick={() => setActiveOverlay("profile")}>
        <Pencil size={16} />
        Изменить профиль
      </button>
      {srcAvatar && (
        <ImageModal
          isOpen={isOpen}
          srcAvatar={srcAvatar}
          onOpenChange={onOpenChange}
        />
      )}
    </article>
  );
}
