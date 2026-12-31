import type { Contact } from "@/entities/friend/model/useContacts";
import { memo } from "react";
import Portrait from "@/entities/user/ui/Portrait";
import { fullName } from "@/entities/user/model/useUsername";
import FriendActions from "@/features/manage-friend/ui/FriendActions";

const labels = {
  incoming: "Входящая заявка",
  outgoing: "Заявка отправлена",
  friend: "В друзьях",
  none: "",
};

function ContactRow({ person }: { person: Contact }) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-4 border-b border-line py-5 last:border-none">
      <div className="flex min-w-0 flex-1 basis-52 items-center gap-4">
        <Portrait person={person} />
        <div className="min-w-0">
          <h3 className="font-semibold wrap-anywhere">{fullName(person)}</h3>
          <p className="mt-1 text-sm text-muted wrap-anywhere">
            {person.relation === "incoming" || person.relation === "outgoing"
              ? labels[person.relation]
              : person.bio || labels[person.relation]}
          </p>
        </div>
      </div>
      <FriendActions person={person} />
    </li>
  );
}

export default memo(ContactRow);
