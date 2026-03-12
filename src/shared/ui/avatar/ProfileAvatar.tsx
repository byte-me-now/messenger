import { Avatar } from "@heroui/avatar";

interface ProfileAvatarProps {
  srcAvatar: string;
}

const ProfileAvatar = ({ srcAvatar }: ProfileAvatarProps) => (
  <Avatar
    showFallback
    className={"block mx-auto w-25 h-25 cursor-pointer"}
    classNames={{
      base: "bg-linear-to-br from-slate-400 to-slate-600",
      icon: "text-white",
    }}
    src={srcAvatar}
  />
);

export default ProfileAvatar;
