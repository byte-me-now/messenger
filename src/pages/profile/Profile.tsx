import { useState } from "react";
import { useUsername } from "@/entities/user/model/useUsername.ts";
import UserInfo from "@/pages/profile/user-info/UserInfo.tsx";
import MainCard from "@/pages/profile/main-card/MainCard.tsx";
import { OverlayContext } from "@/pages/profile/model/user-context.ts";
import ThemeOverlay from "@/entities/user/ui/theme-overlay/ThemeOverlay.tsx";
import EditProfileOverlay from "@/features/update-profile-info/ui/EditProfileOverlay.tsx";

const Profile = () => {
  const { name, surname } = useUsername() ?? {};

  const [activeOverlay, setActiveOverlay] = useState<string | null>(null);
  const closeOverlay = () => setActiveOverlay(null);

  return (
    <section className={"px-2 relative"}>
      <OverlayContext.Provider value={{ setActiveOverlay, activeOverlay }}>
        <UserInfo name={name ?? ""} surname={surname ?? ""} />

        <MainCard />
        <ThemeOverlay onClose={closeOverlay} />
        <EditProfileOverlay onClose={closeOverlay} />
      </OverlayContext.Provider>
    </section>
  );
};

export default Profile;
