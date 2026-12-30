import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { UserRoundPlus } from "lucide-react";
import { useMessenger } from "@/widgets/messenger/model/useMessenger";
import ChatList from "@/widgets/chat-list/ui/ChatList";
import Conversation from "@/widgets/conversation/ui/Conversation";
import { useAccount } from "@/entities/user/model/useUsername";
import Status from "@/shared/ui/status/Status";

export default function Chats() {
  const { contacts, loading, error } = useMessenger();
  const friends = useMemo(
    () => contacts.filter((c) => c.relation === "friend"),
    [contacts],
  );
  const { id } = useParams();
  const { id: uid } = useAccount();
  const person = friends.find((c) => c.id === id);

  if (error || loading) return <Status error={error} />;

  return (
    <div className="flex h-full">
      <ChatList friends={friends} />
      {id && (person || uid === id) ? (
        <Conversation key={id} id={id} person={person} />
      ) : (
        <section
          className={`min-w-0 flex-1 flex-col items-center justify-center gap-4 bg-canvas p-6 text-center md:flex ${id ? "flex" : "hidden"}`}
        >
          <div className="landscape mb-3 size-48 rounded-full bg-cover bg-bottom" />
          <h2 className="text-2xl font-bold">
            {id
              ? "Чат недоступен"
              : friends.length
                ? "Выберите чат"
                : "Начните общение"}
          </h2>
          <p className="max-w-sm text-sm leading-6 text-muted">
            {id
              ? "Обмениваться сообщениями можно только с друзьями."
              : friends.length
                ? "Откройте диалог слева или найдите новых друзей."
                : "Найдите друзей по имени или сохраните первую заметку в «Избранном»."}
          </p>
          <Link className="primary mt-2" to={id ? "/" : "/friends?tab=search"}>
            {id ? (
              "К чатам"
            ) : (
              <>
                <UserRoundPlus size={17} />
                Найти друзей
              </>
            )}
          </Link>
        </section>
      )}
    </div>
  );
}
