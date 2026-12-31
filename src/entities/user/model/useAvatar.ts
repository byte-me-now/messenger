import type { AvatarRef } from "../api/types";
import { useEffect, useState } from "react";
import { getAvatar } from "../api/avatar";

export function useAvatar(person?: AvatarRef) {
  const uid = person?.id;
  const version = person?.avatarVersion;
  const [photo, setPhoto] = useState<{
    uid: string;
    version: string;
    image: string;
  }>();

  useEffect(() => {
    if (!uid || !version) return;
    let active = true;

    getAvatar(uid, version).then((image) => {
      if (active) setPhoto({ uid, version, image });
    });

    return () => {
      active = false;
    };
  }, [uid, version]);

  return photo && photo.uid === uid && photo.version === version
    ? photo.image
    : "";
}
