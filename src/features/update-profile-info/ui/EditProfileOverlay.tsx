import { useRevalidator } from "react-router-dom";
import { useThemeContext } from "@/pages/profile/model/user-context.ts";
import { OVERLAYS } from "@/pages/profile/model/consts.ts";
import UploadAvatar from "@/features/update-profile-info/ui/UploadAvatar.tsx";
import { FormUpdateInfo } from "@/features/update-profile-info/ui/FormUpdateInfo.tsx";
import { ProfileOverlayProps } from "@/features/update-profile-info/model/types.ts";

const EditProfileOverlay = ({
  onClose,
  srcAvatar,
  name,
  surname,
}: ProfileOverlayProps) => {
  const { activeOverlay } = useThemeContext();
  const { revalidate } = useRevalidator();

  const isOpen = activeOverlay === OVERLAYS.PROFILE;

  return (
    <div
      className={`
        fixed top-0 right-0 w-full h-full bg-gray-600 z-50
        transition-transform duration-300 mt-5 pt-8 px-2
        ${isOpen ? "translate-x-0" : "translate-x-full"}
      `}
    >
      <UploadAvatar
        revalidate={revalidate}
        srcAvatar={srcAvatar}
        onClose={onClose}
      />

      <FormUpdateInfo name={name} surname={surname} onClose={onClose} />
    </div>
  );
};

export default EditProfileOverlay;
