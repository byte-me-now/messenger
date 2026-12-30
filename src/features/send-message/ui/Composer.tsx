import { useState, useRef } from "react";
import { SendHorizontal } from "lucide-react";
import { send } from "@/entities/message/api/messages";
import { useAccount } from "@/entities/user/model/useUsername";

export default function Composer({ id }: { id: string }) {
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const { id: uid } = useAccount();
  const input = useRef<HTMLTextAreaElement>(null);

  async function submit() {
    if (!text.trim() || busy) return;
    setBusy(true);
    setError(false);
    try {
      await send(uid, id, text);
      setText("");
      input.current?.focus();
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      className="bg-surface px-4 py-4 sm:px-7"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      {error && (
        <p className="error-text mb-2" role="alert">
          Сообщение не отправлено. Попробуйте ещё раз.
        </p>
      )}
      <div className="mx-auto flex max-w-4xl items-end gap-3">
        <textarea
          ref={input}
          aria-label="Сообщение"
          className="max-h-36 min-h-12 flex-1 resize-none rounded-2xl bg-soft px-5 py-3 text-base outline-none [field-sizing:content] focus:ring-1 focus:ring-brand"
          maxLength={4000}
          placeholder="Напишите сообщение…"
          readOnly={busy}
          rows={1}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (
              e.key === "Enter" &&
              !e.shiftKey &&
              !e.nativeEvent.isComposing
            ) {
              e.preventDefault();
              submit();
            }
          }}
        />
        <button
          aria-label="Отправить"
          className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand text-white hover:brightness-110"
          disabled={!text.trim() || busy}
          type="submit"
        >
          <SendHorizontal size={21} />
        </button>
      </div>
    </form>
  );
}
