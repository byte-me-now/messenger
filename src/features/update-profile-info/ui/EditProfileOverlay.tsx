import { Camera } from "lucide-react";
import { Input } from "@heroui/input";
import { Textarea } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { Button } from "@heroui/button";
import { useRevalidator } from "react-router-dom";
import { useThemeContext } from "@/pages/profile/model/user-context.ts";
import { OVERLAYS } from "@/pages/profile/model/consts.ts";
import { ProfileAvatar } from "@/shared/ui";
import { uploadAvatar } from "@/features/update-profile-info/api/avatar/uploadAvatar.ts";
import { getAuthSession } from "@/shared/lib/auth/getSession.ts";
import { saveAvatarUrl } from "@/features/update-profile-info/api/avatar/saveAvatarUrl.ts";

interface ProfileOverlayProps {
  onClose: () => void;
  srcAvatar: string;
  name: string;
  surname: string;
}

const EditProfileOverlay = ({
  onClose,
  srcAvatar,
  name,
  surname,
}: ProfileOverlayProps) => {
  const { activeOverlay } = useThemeContext();
  const { revalidate } = useRevalidator();

  const isOpen = activeOverlay === OVERLAYS.PROFILE;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    const file = e.target.files[0];
    const user = await getAuthSession();

    if (user?.uid) {
      const url = await uploadAvatar(file, user.uid);

      console.log(url);

      if (url) {
        const response = await saveAvatarUrl(url, user.uid);

        if (response) {
          onClose();
          revalidate();
        }
      }
    }
  };

  return (
    <div
      className={`
        fixed top-0 right-0 w-full h-full bg-gray-600 z-50
        transition-transform duration-300 mt-5 pt-8 px-2
        ${isOpen ? "translate-x-0" : "translate-x-full"}
      `}
    >
      <input
        accept={"image/*"}
        className={"hidden"}
        id={"avatar-upload"}
        type="file"
        onChange={handleFileChange}
      />
      <label
        className={"relative w-max mx-auto block"}
        htmlFor={"avatar-upload"}
      >
        <ProfileAvatar srcAvatar={srcAvatar} />
        <Camera
          className={
            "absolute bottom-0 right-0 block  p-1 bg-blue-500 rounded-[10px]"
          }
          size={28}
        />
      </label>

      <div className={"flex flex-col gap-2 mt-5"}>
        <Input placeholder={"Имя"} size={"lg"} value={name} />
        <Input placeholder={"Фамилия"} size={"lg"} value={surname} />
        <Textarea placeholder={"Напишите о себе"} size={"lg"} />

        <Select defaultSelectedKeys={["three"]} label={"Удалить профиль через"}>
          <SelectItem key={"one"}>1 месяц</SelectItem>
          <SelectItem key={"two"}>3 месяца</SelectItem>
          <SelectItem key={"three"}>6 месяцев</SelectItem>
        </Select>

        <Button className={"font-semibold text-md"}>Выйти из профиля</Button>
        <Button className={"font-semibold text-md text-red-400 bg-transparent"}>
          Удалить профиль
        </Button>
      </div>
      <button
        className={"absolute top-0 left-2 font-semibold text-white"}
        onClick={onClose}
      >
        Отменить
      </button>
      <button className={"absolute top-0 right-2 font-semibold text-white"}>
        Сохранить
      </button>
    </div>
  );
};

export default EditProfileOverlay;
