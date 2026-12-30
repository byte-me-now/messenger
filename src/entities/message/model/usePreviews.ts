import { useState, useEffect } from "react";
import { onSnapshot } from "firebase/firestore";
import { history, Message } from "../api/messages";

export function usePreviews(uid: string, ids: string[]) {
  const [latest, setLatest] = useState<Record<string, Message | undefined>>({});

  useEffect(() => {
    const stops = ids.map((id) =>
      onSnapshot(
        history(uid, id, 1),
        (snapshot) => {
          const first = snapshot.docs[0];
          const last = first
            ? ({
                ...first.data({ serverTimestamps: "estimate" }),
                id: first.id,
              } as Message)
            : undefined;

          setLatest((prev) => ({ ...prev, [id]: last }));
        },
        () => setLatest((prev) => ({ ...prev, [id]: undefined })),
      ),
    );

    return () => stops.forEach((stop) => stop());
  }, [uid, ids]);

  return latest;
}
