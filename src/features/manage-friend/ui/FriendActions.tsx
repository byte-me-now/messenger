import { useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, UserPlus, UserMinus, Check } from "lucide-react";
import { accept, remove, invite } from "@/entities/friend/api/friendships";
import { Contact } from "@/entities/friend/model/useContacts";
import { useAccount, fullName } from "@/entities/user/model/useUsername";

export default function FriendActions({ person }: { person: Contact }) {
  const { id: uid } = useAccount();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const { id, relation } = person;

  const run = async (action: typeof invite) => {
    setBusy(true);
    setFailed(false);
    try {
      await action(uid, id);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };
  const unfriend = () => {
    if (
      window.confirm(
        `Удалить из друзей: ${fullName(person)}? Переписка будет скрыта до повторного добавления.`,
      )
    )
      run(remove);
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {relation === "friend" && (
        <>
          <Link className="primary" to={"/chat/" + id}>
            <MessageCircle size={17} />
            Написать
          </Link>
          <button
            aria-label="Удалить из друзей"
            className="icon-button text-muted hover:text-rose-500"
            disabled={busy}
            title="Удалить из друзей"
            onClick={unfriend}
          >
            <UserMinus size={20} />
          </button>
        </>
      )}
      {relation === "none" && (
        <button className="primary" disabled={busy} onClick={() => run(invite)}>
          <UserPlus size={17} />
          Добавить
        </button>
      )}
      {relation === "incoming" && (
        <button className="primary" disabled={busy} onClick={() => run(accept)}>
          <Check size={17} />
          Принять
        </button>
      )}
      {(relation === "incoming" || relation === "outgoing") && (
        <button className="subtle" disabled={busy} onClick={() => run(remove)}>
          {relation === "incoming" ? "Отклонить" : "Отменить заявку"}
        </button>
      )}
      {failed && (
        <p className="error-text" role="alert">
          Не удалось обновить. Повторите попытку.
        </p>
      )}
    </div>
  );
}
