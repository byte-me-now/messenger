import { useState } from "react";
import UserInfo from "./user-info/UserInfo";
import MainCard from "./main-card/MainCard";
import { OverlayContext } from "./model/user-context";
import PersonalData from "./user-info/PersonalData";
import { useAvatar } from "@/entities/user/model/useAvatar";
import ThemeOverlay from "@/entities/user/ui/theme-overlay/ThemeOverlay";
import EditProfileOverlay from "@/features/update-profile-info/ui/EditProfileOverlay";
import { useAccount } from "@/entities/user/model/useUsername";
import { PassModal } from "@/features/auth/delete-user";

export default function Profile() {
  const user = useAccount();
  const srcAvatar = useAvatar(user);
  const [activeOverlay, setActiveOverlay] = useState<string | null>(null);
  const close = () => setActiveOverlay(null);

  return (
    <OverlayContext.Provider value={{ activeOverlay, setActiveOverlay }}>
      <section className="workspace">
        <div className="page">
          <h1 className="page-title">Профиль</h1>
          <div className="grid items-start gap-5 lg:grid-cols-[.9fr_1.2fr]">
            <UserInfo
              name={user.name}
              srcAvatar={srcAvatar}
              surname={user.surname}
            />
            <div className="space-y-5">
              <PersonalData />
              <MainCard />
            </div>
          </div>
        </div>
        <ThemeOverlay open={activeOverlay === "theme"} onClose={close} />
        <EditProfileOverlay
          open={activeOverlay === "profile"}
          srcAvatar={srcAvatar}
          onClose={close}
        />
        <PassModal isOpen={activeOverlay === "delete"} onOpenChange={close} />
      </section>
    </OverlayContext.Provider>
  );
}
