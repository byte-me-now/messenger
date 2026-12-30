import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import History from "./History";
import { Contact } from "@/entities/friend/model/useContacts";
import Portrait from "@/entities/user/ui/Portrait";
import { fullName } from "@/entities/user/model/useUsername";
import Composer from "@/features/send-message/ui/Composer";

export default function Conversation({
  id,
  person,
}: {
  id: string;
  person?: Contact;
}) {
  return (
    <section className="flex min-w-0 flex-1 flex-col bg-canvas">
      <header className="flex items-center gap-3 border-b border-line bg-surface px-3 py-4 sm:px-6">
        <Link aria-label="К чатам" className="icon-button md:hidden!" to="/">
          <ArrowLeft />
        </Link>
        <Portrait person={person} />
        <div className="min-w-0">
          <h2 className="truncate font-semibold">
            {person ? fullName(person) : "Избранное"}
          </h2>
          <p className="truncate text-sm text-muted">
            {person ? person.bio || "В друзьях" : "Личные заметки"}
          </p>
        </div>
      </header>
      <History id={id} />
      <Composer id={id} />
    </section>
  );
}
