import { useEffect, useState, useMemo } from "react";
import { onSnapshot } from "firebase/firestore";
import { myLinks, Friendship } from "../api/friendships";
import { Person } from "@/entities/user/api/types";
import { fullName } from "@/entities/user/model/useUsername";
import { usePeople } from "@/entities/user/model/usePeople";

export type Contact = Person & {
  relation: "friend" | "incoming" | "outgoing" | "none";
};
type Relations = Map<string, Contact["relation"]>;

export function useContacts(uid: string, directory: boolean) {
  const [states, setStates] = useState<Relations>();
  const [error, setError] = useState(false);

  useEffect(
    () =>
      onSnapshot(
        myLinks(uid),
        (snapshot) => {
          const next: Relations = new Map();

          snapshot.docs.forEach((doc) => {
            const link = doc.data() as Friendship;
            const peer = link.members.find((id) => id !== uid);

            if (peer)
              next.set(
                peer,
                link.status === "accepted"
                  ? "friend"
                  : link.sender === uid
                    ? "outgoing"
                    : "incoming",
              );
          });
          setStates(next);
        },
        () => setError(true),
      ),
    [uid],
  );

  const ids = useMemo(() => states && [...states.keys()], [states]);
  const { people, failed } = usePeople(directory ? "directory" : ids);
  const contacts = useMemo(
    () =>
      (people ?? [])
        .filter((person) => person.id !== uid)
        .map<Contact>((p) => ({ ...p, relation: states?.get(p.id) ?? "none" }))
        .sort((a, b) => fullName(a).localeCompare(fullName(b), "ru")),
    [people, states, uid],
  );

  return { contacts, loading: !people || !states, error: error || failed };
}
