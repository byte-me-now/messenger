import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { auth } from "@/shared/config/firebase/config.ts";

const LogoutButton = (style: { className: string }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await auth.signOut();
      localStorage.removeItem("data");
      navigate("/login");
    } catch (e) {
      console.error("Ошибка при выходе ", e);
    }
  };

  return <LogOut className={style.className} onClick={handleLogout} />;
};

export default LogoutButton;
