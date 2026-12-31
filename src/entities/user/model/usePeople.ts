import type { Person } from "../api/types";
import { useEffect, useState } from "react";
import {
  collection,
  documentId,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";
import { db } from "@/shared/config/firebase/config";

type Scope = string[] | "directory";

function profileQueries(scope: Scope) {
  const profiles = collection(db, "profiles");

  if (scope === "directory") return [query(profiles)];
  const groups = [];

  for (let i = 0; i < scope.length; i += 30) {
    groups.push(
      query(profiles, where(documentId(), "in", scope.slice(i, i + 30))),
    );
  }

  return groups;
}

export function usePeople(scope?: Scope) {
  const [result, setResult] = useState<{ scope: Scope; people: Person[] }>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!scope) return;
    setFailed(false);
    const groups = profileQueries(scope);

    if (!groups.length) {
      setResult({ scope, people: [] });

      return;
    }
    const results = new Map<number, Person[]>();
    const stops = groups.map((group, index) =>
      onSnapshot(
        group,
        (snapshot) => {
          results.set(
            index,
            snapshot.docs.map((d) => ({ ...d.data(), id: d.id }) as Person),
          );
          if (results.size === groups.length)
            setResult({ scope, people: [...results.values()].flat() });
        },
        () => setFailed(true),
      ),
    );

    return () => stops.forEach((stop) => stop());
  }, [scope]);

  // Не выдаём старый список друзей за пустой результат поиска по каталогу.
  const people =
    scope === "directory" && result?.scope !== scope
      ? undefined
      : result?.people;

  return { people, failed };
}
