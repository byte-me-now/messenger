import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { UsersRound, UserRoundPlus } from "lucide-react";
import { useMessenger } from "@/widgets/messenger/model/useMessenger";
import ContactRow from "@/widgets/friend-list/ui/ContactRow";
import { fullName } from "@/entities/user/model/useUsername";
import Search from "@/shared/ui/search/Search";
import Status from "@/shared/ui/status/Status";

const tabs = [
  ["friends", "Мои друзья", "Список друзей пока пуст"],
  ["requests", "Заявки", "Нет активных заявок"],
  ["search", "Поиск людей", "Пока нет других пользователей"],
] as const;

export default function Friends() {
  const { contacts, loading, error } = useMessenger();
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [tab, , empty] =
    tabs.find(([key]) => key === params.get("tab")) || tabs[0];
  const open = (key: string) => {
    setSearch("");
    setParams({ tab: key });
  };
  const groups = {
    friends: contacts.filter((c) => c.relation === "friend"),
    requests: contacts.filter((c) =>
      ["incoming", "outgoing"].includes(c.relation),
    ),
    search: contacts,
  };
  const results = groups[tab].filter((c) =>
    fullName(c).toLowerCase().includes(search.toLowerCase().trim()),
  );

  return (
    <section className="workspace">
      <div className="page">
        <h1 className="page-title">Друзья</h1>
        <div className="panel">
          <div className="mb-6 flex gap-5 overflow-x-auto border-b border-line text-sm font-semibold whitespace-nowrap sm:gap-8">
            {tabs.map(([key, title]) => (
              <button
                key={key}
                aria-pressed={key === tab}
                className={
                  "border-b-2 pb-4 " +
                  (key === tab
                    ? "border-brand text-accent"
                    : "border-transparent text-muted")
                }
                onClick={() => open(key)}
              >
                {title}
                {key !== "search" && groups[key].length > 0
                  ? " " + groups[key].length
                  : ""}
              </button>
            ))}
          </div>
          <Search
            placeholder="Поиск по имени или фамилии"
            value={search}
            onChange={setSearch}
          />
          {loading || error ? (
            <Status error={error} />
          ) : results.length ? (
            <ul>
              {results.map((p) => (
                <ContactRow key={p.id} person={p} />
              ))}
            </ul>
          ) : (
            <div className="flex flex-col items-center gap-5 py-16 text-center">
              <UsersRound className="text-accent" size={44} strokeWidth={1.5} />
              <h2 className="font-semibold">
                {search ? "Никого не нашли" : empty}
              </h2>
              {tab !== "search" && (
                <button className="primary" onClick={() => open("search")}>
                  <UserRoundPlus size={18} />
                  Найти друзей
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
