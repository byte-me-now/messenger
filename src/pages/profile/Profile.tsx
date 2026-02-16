import { useState } from "react";
import { useUsername } from "@/entities/user/model/useUsername.ts";
import UserInfo from "@/pages/profile/user-info/UserInfo.tsx";
import MainCard from "@/pages/profile/main-card/MainCard.tsx";
import { ThemeOverlayContext } from "@/pages/profile/model/user-context.ts";
import ThemeOverlay from "@/entities/user/ui/theme-overlay/ThemeOverlay.tsx";

const Profile = () => {
  const { name, surname } = useUsername() ?? {};
  const [isThemeOpen, setIsThemeOpen] = useState(false);

  return (
    <section className={"px-2 relative"}>
      <UserInfo name={name ?? ""} surname={surname ?? ""} />

      <ThemeOverlayContext.Provider value={{ isThemeOpen, setIsThemeOpen }}>
        <MainCard />
        <ThemeOverlay />
      </ThemeOverlayContext.Provider>
    </section>
  );
};

export default Profile;
