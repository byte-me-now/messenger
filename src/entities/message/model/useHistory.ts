import { onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import { Message, history } from "../api/messages";

export default function useHistory(uid: string, id: string) {
  const [limit, setLimit] = useState(50);
  const [items, setItems] = useState<Message[]>();
  const [error, setError] = useState(false);
  const [more, setMore] = useState(false);

  useEffect(
    () =>
      onSnapshot(
        history(uid, id, limit + 1),
        (snapshot) => {
          setMore(snapshot.size > limit);
          setItems(
            snapshot.docs
              .slice(0, limit)
              .reverse()
              .map(
                (doc) =>
                  ({
                    ...doc.data({ serverTimestamps: "estimate" }),
                    id: doc.id,
                  }) as Message,
              ),
          );
        },
        () => setError(true),
      ),
    [uid, id, limit],
  );

  return {
    items,
    error,
    more,
    loadMore: () => setLimit((value) => value + 50),
  };
}
