import { Camera } from "lucide-react";
import React from "react";
import { ProfileAvatar } from "@/shared/ui";

interface UploadAvatarProps {
  handleFileChange: React.ChangeEventHandler<HTMLInputElement>;
  srcAvatar: string;
}

const UploadAvatar = ({ handleFileChange, srcAvatar }: UploadAvatarProps) => {
  return (
    <>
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
    </>
  );
};

export default UploadAvatar;
