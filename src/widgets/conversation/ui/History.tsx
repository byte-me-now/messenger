import { Fragment, useLayoutEffect, useRef } from "react";
import { Bookmark, MessagesSquare } from "lucide-react";
import { useAccount } from "@/entities/user/model/useUsername";
import useHistory from "@/entities/message/model/useHistory";
import { day, time } from "@/entities/message/model/formatTime";
import Status from "@/shared/ui/status/Status";

export default function History({ id }: { id: string }) {
  const { id: uid } = useAccount();
  const { items, error, more, loadMore } = useHistory(uid, id);
  const scroll = useRef<HTMLDivElement>(null);
  const height = useRef(0);

  useLayoutEffect(() => {
    const el = scroll.current;

    if (el) {
      el.scrollTop = height.current
        ? el.scrollHeight - height.current
        : el.scrollHeight;
      height.current = 0;
    }
  }, [items]);
  if (error || !items)
    return (
      <div className="flex-1">
        <Status error={error} />
      </div>
    );
  const Icon = id === uid ? Bookmark : MessagesSquare;

  return (
    <div ref={scroll} className="flex-1 overflow-y-auto px-4 py-6 sm:px-8">
      {!items.length && (
        <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
          <Icon className="text-accent" size={44} strokeWidth={1.4} />
          <h2 className="font-semibold">
            {id === uid ? "Сохраняйте заметки и ссылки" : "Начните переписку"}
          </h2>
          <p className="text-sm text-muted">
            {id === uid
              ? "Эти сообщения видны только вам"
              : "Отправьте первое сообщение"}
          </p>
        </div>
      )}
      <div className="mx-auto flex max-w-4xl flex-col gap-2">
        {more && (
          <button
            className="subtle self-center"
            onClick={() => {
              height.current = scroll.current!.scrollHeight;
              loadMore();
            }}
          >
            Более ранние сообщения
          </button>
        )}
        {items.map((m, i) => {
          const own = m.sender === uid;

          return (
            <Fragment key={m.id}>
              {(!i || day(m.sentAt) !== day(items[i - 1].sentAt)) && (
                <span className="my-3 self-center rounded-full bg-surface px-4 py-1.5 text-xs text-muted">
                  {day(m.sentAt)}
                </span>
              )}
              <div
                className={
                  "max-w-[85%] rounded-2xl px-4 py-2.5 text-[15px] whitespace-pre-wrap wrap-anywhere shadow-xs sm:max-w-[70%] " +
                  (own
                    ? "self-end rounded-br-sm bg-brand text-white"
                    : "self-start rounded-bl-sm bg-surface")
                }
              >
                {m.text}
                <time className="float-right mt-2 ml-3 text-[11px] opacity-80">
                  {time(m.sentAt)}
                </time>
              </div>
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}
