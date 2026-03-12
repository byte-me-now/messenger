import { Camera } from "lucide-react";
import React from "react";
import { ProfileAvatar } from "@/shared/ui";
import { getAuthSession } from "@/shared/lib/auth/getSession.ts";
import { uploadAvatar } from "@/features/update-profile-info/api/avatar/uploadAvatar.ts";
import { saveAvatarUrl } from "@/features/update-profile-info/api/avatar/saveAvatarUrl.ts";
import { UploadAvatarProps } from "@/features/update-profile-info/model/types.ts";

const UploadAvatar = (props: UploadAvatarProps) => {
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    const file = e.target.files[0];
    const user = await getAuthSession();

    if (user?.uid) {
      const url = await uploadAvatar(file, user.uid);

      if (url) {
        const response = await saveAvatarUrl(url, user.uid);

        if (response) {
          props.onClose();
          props.revalidate();
        }
      }
    }
  };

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
        <ProfileAvatar srcAvatar={props.srcAvatar} />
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
