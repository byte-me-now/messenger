import { doc, getDoc } from "firebase/firestore";
import { db } from "@/shared/config/firebase/config";

// Один запрос для одинаковых аватаров в меню, списке и открытом чате.
const cache = new Map<string, { version: string; request: Promise<string> }>();

function remember(uid: string, version: string, request: Promise<string>) {
  cache.delete(uid);
  if (cache.size >= 100) cache.delete(cache.keys().next().value!);
  cache.set(uid, { version, request });
}

export function cacheAvatar(
  uid: string,
  version: string,
  image: string | null,
) {
  if (image) remember(uid, version, Promise.resolve(image));
  else cache.delete(uid);
}

export function getAvatar(uid: string, version: string) {
  const cached = cache.get(uid);

  if (cached?.version === version) return cached.request;

  const request = getDoc(doc(db, "avatars", uid))
    .then((snapshot) => {
      const data = snapshot.data();

      if (!data || data.version !== version) throw new Error("Фото недоступно");

      return data.image as string;
    })
    .catch(() => {
      if (cache.get(uid)?.version === version) cache.delete(uid);

      return "";
    });

  remember(uid, version, request);

  return request;
}
