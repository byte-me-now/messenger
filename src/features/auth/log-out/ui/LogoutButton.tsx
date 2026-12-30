import { LogOut } from "lucide-react";
import { auth } from "@/shared/config/firebase/config";

export default function LogoutButton({ className }: { className: string }) {
  return (
    <button className={className} onClick={() => auth.signOut()}>
      <LogOut size={20} />
      Выйти из аккаунта
    </button>
  );
}
