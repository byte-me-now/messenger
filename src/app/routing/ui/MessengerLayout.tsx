import { Outlet, useLocation, useSearchParams } from "react-router-dom";
import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import BottomNavigation from "@/widgets/bottom-navigation/ui/BottomNavigation";
import { useAccount } from "@/entities/user/model/useUsername";
import { useContacts } from "@/entities/friend/model/useContacts";
import { auth } from "@/shared/config/firebase/config";
import { FooterLayout } from "@/shared/ui";
import { ThemeSwitch } from "@/app/hero-ui/theme-switch";

function Workspace({ uid }: { uid: string }) {
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const state = useContacts(
    uid,
    pathname === "/friends" && params.get("tab") === "search",
  );
  const incoming = state.contacts.filter(
    (c) => c.relation === "incoming",
  ).length;

  useEffect(
    () =>
      onAuthStateChanged(auth, (user) => {
        if (user?.uid !== uid) location.replace(user ? "/" : "/login");
      }),
    [uid],
  );

  return (
    <FooterLayout
      navigation={<BottomNavigation count={incoming} theme={<ThemeSwitch />} />}
    >
      <Outlet context={state} />
    </FooterLayout>
  );
}

export default function MessengerLayout() {
  const { id } = useAccount();

  return <Workspace key={id} uid={id} />;
}
