import type { UserInfo } from "@/pages/profile/user-info/model/types.ts";
import { Pen } from "lucide-react";
import LogoutButton from "@/features/auth/log-out/ui/LogoutButton.tsx";
import { useThemeContext } from "@/pages/profile/model/user-context.ts";
import { ProfileAvatar } from "@/shared/ui";

const UserInfo = ({ name, surname, srcAvatar }: UserInfo) => {
  const { setActiveOverlay } = useThemeContext();

  return (
    <div className={"text-center relative mt-5"}>
      <ProfileAvatar srcAvatar={srcAvatar} />

      <p className={"font-display text-3xl mt-3 text-white"}>
        {name} {surname}
      </p>
      <LogoutButton className={"absolute left-2 top-0 text-white"} />
      <Pen
        className={"absolute right-2 top-0 text-white"}
        onClick={() => setActiveOverlay("profile")}
      />
    </div>
  );
};

export default UserInfo;
