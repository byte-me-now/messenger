import { Link } from "react-router-dom";
import { useEffect } from "react";
import { Message } from "@/entities/message/api/messages";
import { day, time } from "@/entities/message/model/formatTime";
import { Contact } from "@/entities/friend/model/useContacts";
import Portrait from "@/entities/user/ui/Portrait";
import { useAccount } from "@/entities/user/model/useUsername";

interface Props {
  id: string;
  person?: Contact;
  title: string;
  message?: Message;
  active: boolean;
}

export default function ChatRow({ id, person, title, message, active }: Props) {
  const { id: uid } = useAccount();
  const key = "read:" + uid + ":" + id;
  const incoming = message?.sender === id && id !== uid;
  const unread =
    incoming && !active && localStorage.getItem(key) !== message?.id;

  useEffect(() => {
    if (active && incoming && message) localStorage.setItem(key, message.id);
  }, [active, incoming, key, message]);

  const label = person ? "Начать переписку" : "Личные заметки";
  const prefix = person && message?.sender === uid ? "Вы: " : "";

  return (
    <Link
      className={
        "mb-1 flex items-center gap-3 rounded-2xl p-3 " +
        (active ? "bg-tint" : "hover:bg-soft")
      }
      to={"/chat/" + id}
    >
      <Portrait person={person} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-1">
          <span className="truncate text-sm font-semibold">{title}</span>
          {message && (
            <time className="shrink-0 text-[11px] text-muted">
              {day(message.sentAt) === "Сегодня"
                ? time(message.sentAt)
                : day(message.sentAt)}
            </time>
          )}
        </div>
        <div className="mt-1 flex items-center justify-between gap-2">
          <p className="truncate text-[13px] text-muted">
            {message ? prefix + message.text : label}
          </p>
          {unread && (
            <span
              aria-label="Новое сообщение"
              className="size-2.5 shrink-0 rounded-full bg-brand"
              role="img"
            />
          )}
        </div>
      </div>
    </Link>
  );
}
