import { useCallback, useMemo, useState } from "react";
import { useLoaderData } from "react-router-dom";
import UserInfo from "@/pages/profile/user-info/UserInfo.tsx";
import MainCard from "@/pages/profile/main-card/MainCard.tsx";
import { OverlayContext } from "@/pages/profile/model/user-context.ts";
import ThemeOverlay from "@/entities/user/ui/theme-overlay/ThemeOverlay.tsx";
import EditProfileOverlay from "@/features/update-profile-info/ui/EditProfileOverlay.tsx";
import { UserData } from "@/entities/user/api/types.ts";
const Profile = () => {
  const { name, surname, avatarUrl } = useLoaderData() as UserData;

  const [activeOverlay, setActiveOverlay] = useState<string | null>(null);
  const closeOverlay = useCallback(() => {
    setActiveOverlay(null);
  }, []);

  const contextValue = useMemo(
    () => ({
      activeOverlay,
      setActiveOverlay,
    }),
    [activeOverlay],
  );

  return (
    <section className={"px-2 relative"}>
      <OverlayContext.Provider value={contextValue}>
        <UserInfo
          name={name ?? ""}
          srcAvatar={avatarUrl ?? ""}
          surname={surname ?? ""}
        />

        <MainCard />
        <ThemeOverlay onClose={closeOverlay} />
        <EditProfileOverlay
          name={name}
          srcAvatar={avatarUrl ?? ""}
          surname={surname}
          onClose={closeOverlay}
        />
      </OverlayContext.Provider>
    </section>
  );
};

export default Profile;
