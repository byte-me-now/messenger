import { useState } from "react";
import UserInfo from "./user-info/UserInfo";
import MainCard from "./main-card/MainCard";
import { OverlayContext } from "./model/user-context";
import ThemeOverlay from "@/entities/user/ui/theme-overlay/ThemeOverlay";
import EditProfileOverlay from "@/features/update-profile-info/ui/EditProfileOverlay";
import { useAccount } from "@/entities/user/model/useUsername";
import { PassModal } from "@/features/auth/delete-user";
import { countries } from "@/features/auth/sign-up/model/constants";

export default function Profile() {
  const user = useAccount();
  const [activeOverlay, setActiveOverlay] = useState<string | null>(null);
  const close = () => setActiveOverlay(null);
  const country = countries.find((c) => c.key === user.country)?.label;

  return (
    <OverlayContext.Provider value={{ activeOverlay, setActiveOverlay }}>
      <section className="workspace">
        <div className="page">
          <h1 className="page-title">Профиль</h1>
          <div className="grid items-start gap-5 lg:grid-cols-[.9fr_1.2fr]">
            <UserInfo
              name={user.name}
              srcAvatar={user.avatarUrl || ""}
              surname={user.surname}
            />
            <div className="space-y-5">
              <article className="panel">
                <h2 className="mb-1 text-lg font-semibold">Личные данные</h2>
                <p className="mb-5 text-sm text-muted">Видны только вам</p>
                <dl className="space-y-3 text-sm">
                  {[
                    ["Почта", user.email],
                    [
                      "Дата рождения",
                      user.dateOfBirth?.split("-").reverse().join("."),
                    ],
                    ["Страна", country],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex flex-wrap justify-between gap-2"
                    >
                      <dt className="text-muted">{label}</dt>
                      <dd className="font-medium wrap-anywhere">
                        {value || "—"}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
              <MainCard />
            </div>
          </div>
        </div>
        <ThemeOverlay open={activeOverlay === "theme"} onClose={close} />
        <EditProfileOverlay
          open={activeOverlay === "profile"}
          srcAvatar={user.avatarUrl || ""}
          onClose={close}
        />
        <PassModal isOpen={activeOverlay === "delete"} onOpenChange={close} />
      </section>
    </OverlayContext.Provider>
  );
}
