import { UsersRound, UserRoundPlus } from "lucide-react";
import { tabs, useFriendSearch } from "./model/useFriendSearch";
import { useMessenger } from "@/widgets/messenger/model/useMessenger";
import ContactList from "@/widgets/friend-list/ui/ContactList";
import Search from "@/shared/ui/search/Search";
import Status from "@/shared/ui/status/Status";

export default function Friends() {
  const { contacts, loading, error } = useMessenger();
  const { search, setSearch, tab, open, groups, results, empty } =
    useFriendSearch(contacts);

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
            <ContactList key={tab} results={results} />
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
