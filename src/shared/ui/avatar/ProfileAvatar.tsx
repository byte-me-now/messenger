import { Avatar, AvatarIcon } from "@heroui/avatar";

const ProfileAvatar = () => (
  <Avatar
    className={"block mx-auto w-25 h-25"}
    classNames={{
      base: "bg-linear-to-br from-slate-400 to-slate-600",
      icon: "text-white",
    }}
    icon={<AvatarIcon />}
  />
);

export default ProfileAvatar;
