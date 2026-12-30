import { mainFields } from "./model/fields";
import CardField from "./card-field/CardField";
import LogoutButton from "@/features/auth/log-out/ui/LogoutButton";

export default function MainCard() {
  return (
    <div className="panel p-3 sm:p-4">
      {mainFields.map((item) => (
        <CardField key={item.name} {...item} />
      ))}
      <LogoutButton className="flex w-full items-center gap-3 rounded-xl px-3 py-4 text-sm font-medium hover:bg-soft" />
    </div>
  );
}
