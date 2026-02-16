import type { UserInfo } from "@/pages/profile/user-info/model/types.ts";
import { Avatar, AvatarIcon } from "@heroui/avatar";
import { Pen } from "lucide-react";
import LogoutButton from "@/features/auth/log-out/ui/LogoutButton.tsx";

const UserInfo = ({ name, surname }: UserInfo) => {
  return (
    <div className={"text-center relative"}>
      <Avatar
        className={"block mx-auto w-25 h-25 mt-10"}
        classNames={{
          base: "bg-linear-to-br from-slate-400 to-slate-600",
          icon: "text-white",
        }}
        icon={<AvatarIcon />}
      />

      <p className={"font-display text-3xl mt-3 text-white"}>
        {name} {surname}
      </p>
      <LogoutButton className={"absolute left-2 top-0 text-white"} />
      <Pen className={"absolute right-2 top-0 text-white"} />
    </div>
  );
};

export default UserInfo;
