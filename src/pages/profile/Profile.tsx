import { Avatar, AvatarIcon } from "@heroui/avatar";
import { Card } from "@heroui/card";
import { Divider } from "@heroui/react";
import {
  Bookmark,
  ChevronRight,
  Info,
  LockKeyhole,
  ShieldCheck,
  Pen,
  SunMoon,
} from "lucide-react";
import LogoutButton from "@/features/auth/log-out/ui/LogoutButton.tsx";
import { useUsername } from "@/entities/user/model/useUsername.ts";

const Profile = () => {
  const { name, surname } = useUsername() ?? {};

  return (
    <section className={"px-2"}>
      <div className={"text-center relative"}>
        <Avatar
          className={"block mx-auto w-25 h-25 mt-10"}
          classNames={{
            base: "bg-linear-to-br from-slate-400 to-slate-600",
            icon: "text-white",
          }}
          icon={<AvatarIcon />}
        />

        <p className={"font-display text-3xl mt-3 text-white"}>
          {name} {surname}
        </p>
        <LogoutButton className={"absolute left-2 top-0 text-white"} />
        <Pen className={"absolute right-2 top-0 text-white"} />
      </div>

      <Card isBlurred className={"p-2 flex flex-col gap-2 mt-10"}>
        <div className={"flex justify-between"}>
          <p className={"flex gap-2 items-center"}>
            <LockKeyhole />
            Безопасность
          </p>
          <ChevronRight />
        </div>
        <Divider />
        <div className={"flex justify-between"}>
          <p className={"flex gap-2 items-center"}>
            <ShieldCheck />
            Конфиденциальность
          </p>
          <ChevronRight />
        </div>
        <Divider />
        <div className={"flex justify-between"}>
          <p className={"flex gap-2 items-center"}>
            <Bookmark />
            Избранное
          </p>
          <ChevronRight />
        </div>
        <Divider />
        <div className={"flex justify-between"}>
          <p className={"flex gap-2 items-center"}>
            <SunMoon />
            Внешний вид
          </p>
          <ChevronRight />
        </div>
      </Card>

      <Card isBlurred className={"p-2 flex flex-col gap-2 mt-5"}>
        <div className={"flex justify-between"}>
          <p className={"flex gap-2 items-center"}>
            <Info />О приложении
          </p>
          <ChevronRight />
        </div>
      </Card>
    </section>
  );
};

export default Profile;
