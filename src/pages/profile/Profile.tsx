import { useUsername } from "@/entities/user/model/useUsername.ts";
import UserInfo from "@/pages/profile/user-info/UserInfo.tsx";
import MainCard from "@/pages/profile/main-card/MainCard.tsx";

const Profile = () => {
  const { name, surname } = useUsername() ?? {};

  return (
    <section className={"px-2"}>
      <UserInfo name={name ?? ""} surname={surname ?? ""} />

      <MainCard />
    </section>
  );
};

export default Profile;
