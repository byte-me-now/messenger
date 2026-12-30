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

// Полный каталог нужен только на вкладке поиска. В чатах читаем карточки участников.
export function usePeople(ids: string[] | undefined, directory: boolean) {
  const [people, setPeople] = useState<Person[]>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!ids) return;
    const profiles = collection(db, "profiles");
    const groups = directory ? [query(profiles)] : [];

    if (!directory) {
      for (let i = 0; i < ids.length; i += 30) {
        groups.push(
          query(profiles, where(documentId(), "in", ids.slice(i, i + 30))),
        );
      }
    }
    if (!groups.length) {
      setPeople([]);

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
            setPeople([...results.values()].flat());
        },
        () => setFailed(true),
      ),
    );

    return () => stops.forEach((stop) => stop());
  }, [directory, ids]);

  return { people, failed };
}
