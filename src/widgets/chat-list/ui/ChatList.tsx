import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { SquarePen } from "lucide-react";
import ChatRow from "./ChatRow";
import { usePreviews } from "@/entities/message/model/usePreviews";
import { fullName, useAccount } from "@/entities/user/model/useUsername";
import { Contact } from "@/entities/friend/model/useContacts";
import Search from "@/shared/ui/search/Search";

export default function ChatList({ friends }: { friends: Contact[] }) {
  const { id: uid } = useAccount();
  const { id: selected } = useParams();
  const [search, setSearch] = useState("");
  const ids = useMemo(() => [uid, ...friends.map((c) => c.id)], [uid, friends]);
  const latest = usePreviews(uid, ids);
  const chats = [undefined, ...friends]
    .map((person) => {
      const id = person?.id ?? uid;

      return {
        id,
        person,
        title: person ? fullName(person) : "Избранное",
        message: latest[id],
      };
    })
    .filter((c) => c.title.toLowerCase().includes(search.toLowerCase().trim()))
    .sort(
      (a, b) =>
        (b.message?.sentAt?.toMillis() ?? 0) -
        (a.message?.sentAt?.toMillis() ?? 0),
    );

  return (
    <aside
      className={`w-full shrink-0 flex-col border-r border-line bg-surface md:flex md:w-[310px] xl:w-[365px] ${selected ? "hidden" : "flex"}`}
    >
      <header className="p-5">
        <div className="mb-5 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Чаты</h1>
          <Link
            aria-label="Новый чат"
            className="icon-button text-accent"
            title="Новый чат"
            to={friends.length ? "/friends" : "/friends?tab=search"}
          >
            <SquarePen size={21} />
          </Link>
        </div>
        <Search placeholder="Поиск чатов" value={search} onChange={setSearch} />
      </header>
      <div className="flex-1 overflow-y-auto px-3">
        {chats.map((chat) => (
          <ChatRow key={chat.id} active={selected === chat.id} {...chat} />
        ))}
        {!chats.length && (
          <p className="p-5 text-center text-sm text-muted">Чат не найден</p>
        )}
      </div>
      <Link
        className="m-5 rounded-xl bg-tint p-3 text-center text-sm font-semibold text-accent"
        to="/friends?tab=search"
      >
        Найти друзей
      </Link>
    </aside>
  );
}
