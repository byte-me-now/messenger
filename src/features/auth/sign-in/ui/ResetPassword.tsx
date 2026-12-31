import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { ArrowLeft } from "lucide-react";
import EmailField from "./DataFields/EmailField";
import { auth } from "@/shared/config/firebase/config";
import { filterAuthErrors } from "@/shared/lib/auth/filterAuthErrors";

export default function ResetPassword({ close }: { close: () => void }) {
  const [status, setStatus] = useState("");

  return (
    <form
      className="auth-form"
      onSubmit={async (event) => {
        event.preventDefault();
        const email = String(
          new FormData(event.currentTarget).get("email"),
        ).trim();

        setStatus("busy");
        try {
          await sendPasswordResetEmail(auth, email);
          setStatus("sent");
        } catch (e) {
          setStatus(filterAuthErrors((e as { code: string }).code));
        }
      }}
    >
      <h1>Сброс пароля</h1>
      {status === "sent" ? (
        <p role="status">
          Проверьте почту и папку «Спам». Ссылка придёт, если этот адрес
          зарегистрирован. Сброс пароля не создаёт аккаунт.
        </p>
      ) : (
        <>
          <EmailField />
          {status && status !== "busy" && (
            <p className="error-text" role="alert">
              {status}
            </p>
          )}
          <button className="primary" disabled={status === "busy"}>
            Отправить ссылку
          </button>
        </>
      )}
      <button
        className="text-link flex items-center gap-2 self-center"
        type="button"
        onClick={close}
      >
        <ArrowLeft size={16} />
        Вернуться ко входу
      </button>
    </form>
  );
}
