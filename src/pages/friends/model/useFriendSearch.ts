import type { Contact } from "@/entities/friend/model/useContacts";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { fullName } from "@/entities/user/model/useUsername";

export const tabs = [
  ["friends", "Мои друзья", "Список друзей пока пуст"],
  ["requests", "Заявки", "Нет активных заявок"],
  ["search", "Поиск людей", "Пока нет других пользователей"],
] as const;

const normalize = (text: string) =>
  text.toLowerCase().replace(/ё/g, "е").trim();

export function useFriendSearch(contacts: Contact[]) {
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [tab, , empty] =
    tabs.find(([key]) => key === params.get("tab")) || tabs[0];
  const open = (key: string) => {
    if (key === tab) return;
    setSearch("");
    setParams({ tab: key });
  };
  const groups = useMemo(
    () => ({
      friends: contacts.filter((c) => c.relation === "friend"),
      requests: contacts.filter(
        (c) => c.relation === "incoming" || c.relation === "outgoing",
      ),
      search: contacts,
    }),
    [contacts],
  );
  const index = useMemo(
    () =>
      groups[tab].map((person) => ({
        person,
        name: normalize(fullName(person)),
      })),
    [groups, tab],
  );
  const terms = normalize(search).split(/\s+/);
  const results = search.trim()
    ? index
        .filter(({ name }) => terms.every((t) => name.includes(t)))
        .map((row) => row.person)
    : groups[tab];

  return { search, setSearch, tab, open, groups, results, empty };
}
